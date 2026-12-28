package com.jobbridge;

import static org.hamcrest.Matchers.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class JobBridgeIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String login(String email, String password) throws Exception {
        MvcResult res = mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("email", email, "password", password))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.accessToken").isNotEmpty())
            .andReturn();
        return objectMapper.readTree(res.getResponse().getContentAsString()).path("data").path("accessToken").asText();
    }

    @Test
    void seededLoginsAndRoleAuthorizationWork() throws Exception {
        mockMvc.perform(get("/api/health"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.status").value("UP"));

        String adminToken = login("admin@gmail.com", "Admin@123");
        String seekerToken = login("jobseeker@gmail.com", "Jobseeker@123");

        mockMvc.perform(get("/api/dashboard/admin").header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.publishedJobs", greaterThanOrEqualTo(6)));

        // Unauthorized job seeker cannot access Admin APIs
        mockMvc.perform(get("/api/dashboard/admin").header("Authorization", "Bearer " + seekerToken))
            .andExpect(status().isForbidden());
        mockMvc.perform(get("/api/applications").header("Authorization", "Bearer " + seekerToken))
            .andExpect(status().isForbidden());
    }

    @Test
    void endToEndRegistrationJobPublishingApplyResumeSnapshotAndStatusUpdate() throws Exception {
        String adminToken = login("admin@gmail.com", "Admin@123");

        // 1. Job seeker registers publicly (role forced to JOB_SEEKER)
        String regEmail = "sanjay.candidate@gmail.com";
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of(
                    "fullName", "Sanjay Menon",
                    "email", regEmail,
                    "mobileNumber", "+91 98111 22334",
                    "password", "Pass@123",
                    "confirmPassword", "Pass@123",
                    "city", "Kochi",
                    "qualification", "B.Tech CSE",
                    "skills", "Java, Spring Boot, MySQL"
                ))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.user.role").value("JOB_SEEKER"));

        String seekerToken = login(regEmail, "Pass@123");

        // 2. Admin creates & publishes a new job
        MvcResult jobRes = mockMvc.perform(post("/api/jobs")
                .header("Authorization", "Bearer " + adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.ofEntries(
                    Map.entry("title", "Associate Java Engineer"),
                    Map.entry("companyName", "Trident SoftTech"),
                    Map.entry("category", "Software Development"),
                    Map.entry("description", "Develop Spring Boot APIs and MySQL data services."),
                    Map.entry("responsibilities", "Write clean Java services and JUnit tests."),
                    Map.entry("location", "Kochi"),
                    Map.entry("requiredQualification", "B.Tech / MCA"),
                    Map.entry("requiredSkills", "Java, Spring Boot, MySQL"),
                    Map.entry("experienceRequired", "0-2 years"),
                    Map.entry("salaryRange", "5 - 7 LPA"),
                    Map.entry("employmentType", "FULL_TIME"),
                    Map.entry("vacancies", 3),
                    Map.entry("applicationDeadline", LocalDate.now().plusDays(20).toString()),
                    Map.entry("applicationMethod", "Portal Resume Apply"),
                    Map.entry("status", "PUBLISHED")
                ))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.status").value("PUBLISHED"))
            .andReturn();
        long jobId = objectMapper.readTree(jobRes.getResponse().getContentAsString()).path("data").path("id").asLong();

        // 3. Job appears in public search
        mockMvc.perform(get("/api/jobs").param("q", "Associate Java Engineer").param("location", "Kochi"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data[0].id").value(jobId));

        // 4. Job Seeker uploads Resume #1 and applies
        byte[] pdf1 = "%PDF-1.4\n%%OriginalResumeV1\n%%EOF\n".getBytes(StandardCharsets.US_ASCII);
        MockMultipartFile file1 = new MockMultipartFile("resume", "Sanjay_V1.pdf", "application/pdf", pdf1);

        MvcResult appRes = mockMvc.perform(multipart("/api/applications")
                .file(file1)
                .param("jobId", String.valueOf(jobId))
                .param("candidateName", "Sanjay Menon")
                .param("candidateEmail", regEmail)
                .param("candidateMobile", "+91 98111 22334")
                .param("coverNote", "Ready for immediate joining")
                .header("Authorization", "Bearer " + seekerToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.referenceNumber", startsWith("JB-")))
            .andExpect(jsonPath("$.data.resumeFileName").value("Sanjay_V1.pdf"))
            .andReturn();
        JsonNode appJson = objectMapper.readTree(appRes.getResponse().getContentAsString()).path("data");
        long appId = appJson.path("id").asLong();
        long originalResumeId = appJson.path("resumeId").asLong();

        // 5. Duplicate application is prevented
        MockMultipartFile fileDup = new MockMultipartFile("resume", "Sanjay_V1.pdf", "application/pdf", pdf1);
        mockMvc.perform(multipart("/api/applications")
                .file(fileDup)
                .param("jobId", String.valueOf(jobId))
                .header("Authorization", "Bearer " + seekerToken))
            .andExpect(status().isConflict());

        // 6. Job Seeker replaces profile resume with V2 -> historical application STILL references V1!
        byte[] pdf2 = "%PDF-1.4\n%%UpdatedResumeV2\n%%EOF\n".getBytes(StandardCharsets.US_ASCII);
        MockMultipartFile file2 = new MockMultipartFile("file", "Sanjay_V2.pdf", "application/pdf", pdf2);
        mockMvc.perform(multipart("/api/profile/resume")
                .file(file2)
                .header("Authorization", "Bearer " + seekerToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.activeResume.originalFileName").value("Sanjay_V2.pdf"));

        mockMvc.perform(get("/api/applications/" + appId).header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.resumeId").value(originalResumeId))
            .andExpect(jsonPath("$.data.resumeFileName").value("Sanjay_V1.pdf"));

        // 7. Admin updates application status & downloads resume
        mockMvc.perform(patch("/api/applications/" + appId + "/status")
                .header("Authorization", "Bearer " + adminToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"SHORTLISTED\",\"remarks\":\"Strong Java fundamentals.\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.status").value("SHORTLISTED"))
            .andExpect(jsonPath("$.data.history", hasSize(2)));

        byte[] downloaded = mockMvc.perform(get("/api/applications/" + appId + "/resume")
                .header("Authorization", "Bearer " + adminToken))
            .andExpect(status().isOk())
            .andExpect(content().contentType(MediaType.APPLICATION_PDF))
            .andReturn().getResponse().getContentAsByteArray();
        assertTrue(new String(downloaded, StandardCharsets.US_ASCII).contains("OriginalResumeV1"));

        // 8. Job Seeker receives notification
        mockMvc.perform(get("/api/notifications").header("Authorization", "Bearer " + seekerToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.unreadCount", greaterThanOrEqualTo(2)));
    }
}
