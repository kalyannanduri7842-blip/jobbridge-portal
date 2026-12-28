package com.jobbridge.service;

import com.jobbridge.domain.entity.Resume;
import com.jobbridge.domain.entity.User;
import com.jobbridge.domain.enums.RoleName;
import com.jobbridge.exception.ApiException;
import com.jobbridge.repository.ResumeRepository;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ResumeStorageService {

    private final ResumeRepository resumeRepository;
    private final Path storageRoot;
    private final long maxResumeBytes;

    public ResumeStorageService(
        ResumeRepository resumeRepository,
        @Value("${jobbridge.storage-dir:./uploads/resumes}") String storageDir,
        @Value("${jobbridge.max-resume-bytes:5242880}") long maxResumeBytes
    ) {
        this.resumeRepository = resumeRepository;
        this.storageRoot = Paths.get(storageDir).toAbsolutePath().normalize();
        this.maxResumeBytes = maxResumeBytes;
        try {
            Files.createDirectories(this.storageRoot);
        } catch (IOException ex) {
            throw new IllegalStateException("Failed to create resume storage directory", ex);
        }
    }

    @Transactional
    public Resume storeUploadedResume(User owner, MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Please upload a PDF resume file.");
        }
        if (file.getSize() > maxResumeBytes) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Resume file exceeds maximum allowed size of 5 MB.");
        }
        String originalName = file.getOriginalFilename() != null ? file.getOriginalFilename().trim() : "resume.pdf";
        if (!originalName.toLowerCase().endsWith(".pdf")) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Only PDF resume files (.pdf) are accepted.");
        }

        byte[] bytes;
        try {
            bytes = file.getBytes();
        } catch (IOException ex) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Unable to read uploaded resume file.");
        }
        if (!isValidPdfBytes(bytes, file.getContentType())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Uploaded file is not a valid PDF document.");
        }

        return saveBytesAsResume(owner, originalName, bytes);
    }

    @Transactional
    public Resume saveBytesAsResume(User owner, String originalFileName, byte[] bytes) {
        List<Resume> previous = resumeRepository.findAllByUserIdOrderByCreatedAtDesc(owner.getId());
        for (Resume r : previous) {
            if (r.isCurrentActive()) {
                r.setCurrentActive(false);
                resumeRepository.save(r);
            }
        }

        String storedName = UUID.randomUUID() + ".pdf";
        Path target = storageRoot.resolve(storedName).normalize();
        if (!target.startsWith(storageRoot)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Invalid storage path.");
        }
        try {
            Files.write(target, bytes);
        } catch (IOException ex) {
            throw new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to persist resume file on server.");
        }

        Resume resume = new Resume();
        resume.setUser(owner);
        resume.setOriginalFileName(originalFileName);
        resume.setStoredFileName(storedName);
        resume.setContentType("application/pdf");
        resume.setFileSize(bytes.length);
        resume.setStoragePath(target.toString());
        resume.setCurrentActive(true);
        return resumeRepository.save(resume);
    }

    @Transactional(readOnly = true)
    public Resume getAuthorizedResume(Long resumeId, Long requesterUserId, RoleName requesterRole) {
        Resume resume = resumeRepository.findById(resumeId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Resume not found."));
        if (requesterRole != RoleName.ADMIN && !resume.getUser().getId().equals(requesterUserId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You are not authorized to access this resume.");
        }
        return resume;
    }

    public Resource loadAsResource(Resume resume) {
        try {
            Path path = Paths.get(resume.getStoragePath()).normalize();
            Resource resource = new UrlResource(path.toUri());
            if (!resource.exists() || !resource.isReadable()) {
                throw new ApiException(HttpStatus.NOT_FOUND, "Resume file could not be read from storage.");
            }
            return resource;
        } catch (ApiException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Resume file is unavailable.");
        }
    }

    private boolean isValidPdfBytes(byte[] bytes, String contentType) {
        boolean hasHeader = bytes.length >= 4 && new String(bytes, 0, 4, StandardCharsets.US_ASCII).equals("%PDF");
        boolean pdfContentType = contentType == null || contentType.equalsIgnoreCase("application/pdf")
            || contentType.equalsIgnoreCase("application/octet-stream");
        return hasHeader && pdfContentType;
    }
}
