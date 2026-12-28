package com.jobbridge.repository;

import com.jobbridge.domain.entity.Job;
import com.jobbridge.domain.enums.EmploymentType;
import com.jobbridge.domain.enums.JobStatus;
import java.time.LocalDate;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface JobRepository extends JpaRepository<Job, Long> {
    long countByStatus(JobStatus status);
    long countByStatusAndApplicationDeadlineGreaterThanEqual(JobStatus status, LocalDate date);
    List<Job> findTop6ByStatusAndApplicationDeadlineGreaterThanEqualOrderByPublishedAtDescCreatedAtDesc(
        JobStatus status, LocalDate date);

    @Query("""
        SELECT j FROM Job j
        WHERE (:status IS NULL OR j.status = :status)
          AND (:onlyOpen = false OR j.applicationDeadline >= :today)
          AND (:employmentType IS NULL OR j.employmentType = :employmentType)
          AND (:category IS NULL OR :category = '' OR LOWER(j.category) = LOWER(:category))
          AND (:location IS NULL OR :location = '' OR LOWER(j.location) LIKE LOWER(CONCAT('%', :location, '%')))
          AND (:experience IS NULL OR :experience = '' OR LOWER(j.experienceRequired) LIKE LOWER(CONCAT('%', :experience, '%')))
          AND (:q IS NULL OR :q = '' OR
               LOWER(j.title) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(j.companyName) LIKE LOWER(CONCAT('%', :q, '%')) OR
               LOWER(j.requiredSkills) LIKE LOWER(CONCAT('%', :q, '%')))
        ORDER BY COALESCE(j.publishedAt, j.createdAt) DESC, j.id DESC
        """)
    List<Job> searchJobs(
        @Param("status") JobStatus status,
        @Param("onlyOpen") boolean onlyOpen,
        @Param("today") LocalDate today,
        @Param("employmentType") EmploymentType employmentType,
        @Param("category") String category,
        @Param("location") String location,
        @Param("experience") String experience,
        @Param("q") String q
    );
}
