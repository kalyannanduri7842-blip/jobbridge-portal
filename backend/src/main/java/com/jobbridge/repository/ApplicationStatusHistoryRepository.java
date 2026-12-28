package com.jobbridge.repository;

import com.jobbridge.domain.entity.ApplicationStatusHistory;
import java.util.List;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationStatusHistoryRepository extends JpaRepository<ApplicationStatusHistory, Long> {
    @EntityGraph(attributePaths = {"changedBy"})
    List<ApplicationStatusHistory> findAllByApplicationIdOrderByChangedAtAsc(Long applicationId);
}
