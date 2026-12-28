package com.jobbridge.repository;

import com.jobbridge.domain.entity.Application;
import com.jobbridge.domain.enums.ApplicationStatus;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    boolean existsByJobIdAndJobSeekerId(Long jobId, Long jobSeekerId);
    long countByStatus(ApplicationStatus status);
    long countByStatusIn(List<ApplicationStatus> statuses);
    long countByJobSeekerId(Long jobSeekerId);
    long countByJobSeekerIdAndStatus(Long jobSeekerId, ApplicationStatus status);
    long countByJobSeekerIdAndStatusIn(Long jobSeekerId, List<ApplicationStatus> statuses);
    long countByJobId(Long jobId);

    @EntityGraph(attributePaths = {"job", "resume", "jobSeeker"})
    Optional<Application> findDetailedById(Long id);

    @EntityGraph(attributePaths = {"job", "resume", "jobSeeker"})
    List<Application> findAllByJobSeekerIdOrderByAppliedAtDesc(Long jobSeekerId);

    @EntityGraph(attributePaths = {"job", "resume", "jobSeeker"})
    @Query("""
        SELECT a FROM Application a
        WHERE (:jobId IS NULL OR a.job.id = :jobId)
          AND (:status IS NULL OR a.status = :status)
          AND (:q IS NULL OR :q = '' OR
               LOWER(a.candidateName) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(a.candidateEmail) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(a.referenceNumber) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(a.job.title) LIKE LOWER(CONCAT('%', :q, '%')))
        ORDER BY a.appliedAt DESC
        """)
    List<Application> searchApplications(
        @Param("jobId") Long jobId,
        @Param("status") ApplicationStatus status,
        @Param("q") String q
    );
}
