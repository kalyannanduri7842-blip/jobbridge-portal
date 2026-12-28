package com.jobbridge.repository;

import com.jobbridge.domain.entity.JobSeekerProfile;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobSeekerProfileRepository extends JpaRepository<JobSeekerProfile, Long> {
    @EntityGraph(attributePaths = {"user"})
    Optional<JobSeekerProfile> findByUserId(Long userId);
}
