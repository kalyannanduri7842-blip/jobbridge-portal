package com.jobbridge.config;

import com.jobbridge.domain.entity.*;
import com.jobbridge.domain.enums.ApplicationStatus;
import com.jobbridge.domain.enums.EmploymentType;
import com.jobbridge.domain.enums.JobStatus;
import com.jobbridge.domain.enums.RoleName;
import com.jobbridge.repository.*;
import com.jobbridge.service.ResumeStorageService;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class JobBridgeDataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final JobSeekerProfileRepository profileRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final ApplicationStatusHistoryRepository historyRepository;
    private final NotificationRepository notificationRepository;
    private final ResumeStorageService resumeStorageService;
    private final PasswordEncoder passwordEncoder;

    private final boolean seedEnabled;
    private final String adminEmail;
    private final String adminPassword;
    private final String seekerEmail;
    private final String seekerPassword;

    public JobBridgeDataInitializer(
        RoleRepository roleRepository,
        UserRepository userRepository,
        JobSeekerProfileRepository profileRepository,
        JobRepository jobRepository,
        ApplicationRepository applicationRepository,
        ApplicationStatusHistoryRepository historyRepository,
        NotificationRepository notificationRepository,
        ResumeStorageService resumeStorageService,
        PasswordEncoder passwordEncoder,
        @Value("${jobbridge.seed.enabled:true}") boolean seedEnabled,
        @Value("${jobbridge.seed.admin-email:admin@gmail.com}") String adminEmail,
        @Value("${jobbridge.seed.admin-password:Admin@123}") String adminPassword,
        @Value("${jobbridge.seed.seeker-email:jobseeker@gmail.com}") String seekerEmail,
        @Value("${jobbridge.seed.seeker-password:Jobseeker@123}") String seekerPassword
    ) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.historyRepository = historyRepository;
        this.notificationRepository = notificationRepository;
        this.resumeStorageService = resumeStorageService;
        this.passwordEncoder = passwordEncoder;
        this.seedEnabled = seedEnabled;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
        this.seekerEmail = seekerEmail;
        this.seekerPassword = seekerPassword;
    }

    @Override
    @Transactional
    public void run(String... args) {
        RoleEntity adminRole = ensureRole(RoleName.ADMIN, "Portal Administrator managing jobs, candidates, and hiring pipeline.");
        RoleEntity seekerRole = ensureRole(RoleName.JOB_SEEKER, "Registered Job Seeker browsing openings and submitting applications.");

        User admin = ensureUser(adminEmail, adminPassword, "Kavitha Narayanan (Admin)", adminRole);

        if (seedEnabled && jobRepository.count() == 0) {
            seedDemoData(admin, seekerRole);
        }
    }

    private RoleEntity ensureRole(RoleName name, String description) {
        return roleRepository.findByName(name).orElseGet(() -> {
            RoleEntity r = new RoleEntity();
            r.setName(name);
            r.setDescription(description);
            return roleRepository.save(r);
        });
    }

    private User ensureUser(String email, String rawPassword, String fullName, RoleEntity role) {
        return userRepository.findByEmailIgnoreCase(email).orElseGet(() -> {
            User u = new User();
            u.setEmail(email.toLowerCase());
            u.setPasswordHash(passwordEncoder.encode(rawPassword));
            u.setFullName(fullName);
            u.setRole(role);
            u.setActive(true);
            return userRepository.save(u);
        });
    }

    private void seedDemoData(User admin, RoleEntity seekerRole) {
        User primarySeeker = ensureUser(seekerEmail, seekerPassword, "Rohan Kulkarni", seekerRole);
        if (profileRepository.findByUserId(primarySeeker.getId()).isEmpty()) {
            JobSeekerProfile p = new JobSeekerProfile();
            p.setUser(primarySeeker);
            p.setMobileNumber("+91 98450 31002");
            p.setCity("Bengaluru");
            p.setQualification("B.Tech in Computer Science");
            p.setSkills("Java 17, Spring Boot, React, TypeScript, MySQL, REST APIs");
            p.setExperienceLevel("1-3 years");
            profileRepository.save(p);
        }
        Resume sampleResume = resumeStorageService.saveBytesAsResume(
            primarySeeker,
            "Rohan_Kulkarni_Resume.pdf",
            createMinimalSamplePdf("Rohan Kulkarni - Java Full Stack Developer Resume")
        );

        User secondSeeker = ensureUser("ananya.rao@gmail.com", seekerPassword, "Ananya Rao", seekerRole);
        if (profileRepository.findByUserId(secondSeeker.getId()).isEmpty()) {
            JobSeekerProfile p2 = new JobSeekerProfile();
            p2.setUser(secondSeeker);
            p2.setMobileNumber("+91 99001 44552");
            p2.setCity("Hyderabad");
            p2.setQualification("MCA");
            p2.setSkills("React, Bootstrap 5, Java, SQL, Manual & API Testing");
            p2.setExperienceLevel("Fresher (0-1 years)");
            profileRepository.save(p2);
        }
        Resume secondResume = resumeStorageService.saveBytesAsResume(
            secondSeeker,
            "Ananya_Rao_CV.pdf",
            createMinimalSamplePdf("Ananya Rao - Software Engineer Resume")
        );

        LocalDate today = LocalDate.now();
        Job j1 = saveJob(admin, "Java Full Stack Developer", "Veridian Systems Pvt Ltd", "Software Development",
            "Design and maintain enterprise Spring Boot REST APIs and React frontend modules backed by MySQL 8.",
            "Build clean REST endpoints; write unit tests; collaborate with QA and DevOps teams.",
            "Bengaluru", "B.E. / B.Tech in CS or IT", "Java 17, Spring Boot, React, MySQL, JWT",
            "0-2 years", "6 - 9 LPA", EmploymentType.FULL_TIME, 4, today.plusDays(30), JobStatus.PUBLISHED);

        Job j2 = saveJob(admin, "Backend Spring Boot Engineer", "Northstar FinTech", "Software Development",
            "Build secure payment settlement and ledger APIs with Hibernate, Flyway, and MySQL.",
            "Implement service logic, SQL query tuning, and security reviews.",
            "Hyderabad", "B.Tech / MCA", "Java, Spring Boot, Spring Security, MySQL, Maven",
            "1-3 years", "8 - 12 LPA", EmploymentType.FULL_TIME, 3, today.plusDays(25), JobStatus.PUBLISHED);

        Job j3 = saveJob(admin, "Frontend React Developer", "Kestrel Commerce", "Web & UI Engineering",
            "Develop accessible, fast web portals using React, TypeScript, Bootstrap, and Axios.",
            "Convert wireframes to responsive views and connect frontend forms to REST APIs.",
            "Pune", "Any Computer Graduate", "React.js, TypeScript, HTML5, CSS3, Bootstrap 5",
            "0-2 years", "5 - 7.5 LPA", EmploymentType.FULL_TIME, 2, today.plusDays(22), JobStatus.PUBLISHED);

        saveJob(admin, "Software QA & Automation Engineer", "Aegis Cloud Services", "Quality Assurance",
            "Execute API integration testing using JUnit, Postman, and end-to-end regression suites.",
            "Design test plans, verify REST responses, and track defects with engineering.",
            "Chennai", "B.Sc / B.Tech / MCA", "Java, JUnit 5, REST Assured, Postman, SQL",
            "0-2 years", "4.5 - 6.5 LPA", EmploymentType.FULL_TIME, 2, today.plusDays(18), JobStatus.PUBLISHED);

        saveJob(admin, "Java Developer Intern", "Horizon Digital Labs", "Internships",
            "6-month structured internship supporting Spring Data JPA microservices and React admin screens.",
            "Pair with senior engineers on API bug fixes, schema migrations, and documentation.",
            "Remote", "Final Year B.Tech / MCA", "Core Java, SQL, HTML, CSS, Git",
            "Fresher", "25,000 / month", EmploymentType.INTERNSHIP, 5, today.plusDays(15), JobStatus.PUBLISHED);

        saveJob(admin, "SQL Data & Reporting Analyst", "Meridian Logistics Group", "Data & Analytics",
            "Build operational KPI reports, MySQL analytical queries, and Excel/CSV reporting pipelines.",
            "Maintain database views, validate daily shipments data, and generate management reports.",
            "Mumbai", "B.Sc / B.Com / B.Tech", "MySQL, SQL Joins, Reporting, Excel",
            "1-3 years", "5 - 8 LPA", EmploymentType.CONTRACT, 2, today.plusDays(28), JobStatus.PUBLISHED);

        saveJob(admin, "Cloud DevOps Engineer (Draft)", "Veridian Systems Pvt Ltd", "Cloud & Infrastructure",
            "Manage Docker containers, CI/CD pipelines, and production Linux infrastructure.",
            "Automate builds and maintain staging environments.",
            "Bengaluru", "B.Tech in CS/IT", "Docker, Linux, GitHub Actions, AWS",
            "2-4 years", "10 - 14 LPA", EmploymentType.FULL_TIME, 1, today.plusDays(40), JobStatus.DRAFT);

        Application app1 = createApplication(
            "JB-2026-0001", j2, primarySeeker, sampleResume,
            "Strong backend Spring Boot and MySQL project experience.",
            ApplicationStatus.SHORTLISTED, "Shortlisted for technical interview round 1.", admin
        );
        createApplication(
            "JB-2026-0002", j1, secondSeeker, secondResume,
            "Enthusiastic graduate with full-stack internship experience.",
            ApplicationStatus.APPLIED, "Application queued for screening.", secondSeeker
        );

        saveNotification(primarySeeker, "Application Shortlisted",
            "Your application " + app1.getReferenceNumber() + " for Backend Spring Boot Engineer has been shortlisted.",
            "STATUS", "/job-seeker/applications");
        saveNotification(primarySeeker, "New Published Jobs Available",
            "6 active job openings are open for applications on JobBridge.",
            "JOB", "/job-seeker/jobs");

        saveNotification(admin, "New Application Received",
            "Ananya Rao applied for Java Full Stack Developer (JB-2026-0002).",
            "APPLICATION", "/admin/applications");
        saveNotification(admin, "Candidate Ready for Interview",
            "Rohan Kulkarni (JB-2026-0001) is shortlisted for Backend Spring Boot Engineer.",
            "APPLICATION", "/admin/applications");
    }

    private Job saveJob(
        User creator, String title, String company, String category, String description, String responsibilities,
        String location, String qualification, String skills, String experience, String salary,
        EmploymentType type, int vacancies, LocalDate deadline, JobStatus status
    ) {
        Job j = new Job();
        j.setCreatedBy(creator);
        j.setTitle(title);
        j.setCompanyName(company);
        j.setCategory(category);
        j.setDescription(description);
        j.setResponsibilities(responsibilities);
        j.setLocation(location);
        j.setRequiredQualification(qualification);
        j.setRequiredSkills(skills);
        j.setExperienceRequired(experience);
        j.setSalaryRange(salary);
        j.setEmploymentType(type);
        j.setVacancies(vacancies);
        j.setApplicationDeadline(deadline);
        j.setApplicationMethod("Portal Resume Apply");
        j.setStatus(status);
        if (status == JobStatus.PUBLISHED) j.setPublishedAt(Instant.now());
        return jobRepository.save(j);
    }

    private Application createApplication(
        String ref, Job job, User seeker, Resume resume, String coverNote,
        ApplicationStatus status, String remarks, User actor
    ) {
        JobSeekerProfile profile = profileRepository.findByUserId(seeker.getId()).orElse(null);
        Application a = new Application();
        a.setReferenceNumber(ref);
        a.setJob(job);
        a.setJobSeeker(seeker);
        a.setResume(resume);
        a.setCandidateName(seeker.getFullName());
        a.setCandidateEmail(seeker.getEmail());
        a.setCandidateMobile(profile != null ? profile.getMobileNumber() : "+91 98000 00000");
        a.setCoverNote(coverNote);
        a.setStatus(status);
        a.setAdminRemarks(remarks);
        a.setAppliedAt(Instant.now());
        applicationRepository.save(a);

        ApplicationStatusHistory h = new ApplicationStatusHistory();
        h.setApplication(a);
        h.setStatus(status);
        h.setRemarks(remarks);
        h.setChangedBy(actor);
        h.setChangedAt(Instant.now());
        historyRepository.save(h);
        return a;
    }

    private void saveNotification(User user, String title, String message, String category, String route) {
        Notification n = new Notification();
        n.setRecipient(user);
        n.setTitle(title);
        n.setMessage(message);
        n.setCategory(category);
        n.setRelatedRoute(route);
        notificationRepository.save(n);
    }

    private byte[] createMinimalSamplePdf(String heading) {
        String safe = heading.replace("(", "").replace(")", "");
        String content = "%PDF-1.4\n1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n"
            + "2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n"
            + "3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>endobj\n"
            + "4 0 obj<< /Length 72 >>stream\nBT /F1 14 Tf 50 720 Td (" + safe + ") Tj ET\nendstream\nendobj\n"
            + "5 0 obj<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>endobj\n"
            + "xref\n0 6\n0000000000 65535 f \n0000000009 00000 n \n0000000058 00000 n \n0000000115 00000 n \n0000000241 00000 n \n0000000364 00000 n \n"
            + "trailer<< /Size 6 /Root 1 0 R >>\nstartxref\n434\n%%EOF\n";
        return content.getBytes(StandardCharsets.US_ASCII);
    }
}
