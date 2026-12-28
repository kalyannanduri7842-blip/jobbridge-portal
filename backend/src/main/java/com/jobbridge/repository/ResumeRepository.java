package com.jobbridge.repository;

import com.jobbridge.domain.entity.Resume;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResumeRepository extends JpaRepository<Resume, Long> {
    Optional<Resume> findFirstByUserIdAndCurrentActiveTrueOrderByCreatedAtDesc(Long userId);
    List<Resume> findAllByUserIdOrderByCreatedAtDesc(Long userId);
}
