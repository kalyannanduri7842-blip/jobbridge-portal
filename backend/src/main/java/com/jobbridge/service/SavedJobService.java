package com.jobbridge.service;

import com.jobbridge.domain.entity.Job;
import com.jobbridge.domain.entity.SavedJob;
import com.jobbridge.domain.entity.User;
import com.jobbridge.dto.JobDtos.JobResponse;
import com.jobbridge.exception.ApiException;
import com.jobbridge.repository.JobRepository;
import com.jobbridge.repository.SavedJobRepository;
import com.jobbridge.repository.UserRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SavedJobService {

    private final SavedJobRepository savedJobRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final JobService jobService;

    public SavedJobService(
        SavedJobRepository savedJobRepository,
        JobRepository jobRepository,
        UserRepository userRepository,
        JobService jobService
    ) {
        this.savedJobRepository = savedJobRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.jobService = jobService;
    }

    @Transactional
    public void save(Long userId, Long jobId) {
        if (savedJobRepository.existsByJobIdAndUserId(jobId, userId)) {
            return;
        }
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found."));
        Job job = jobRepository.findById(jobId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job posting not found."));
        SavedJob sj = new SavedJob();
        sj.setUser(user);
        sj.setJob(job);
        savedJobRepository.save(sj);
    }

    @Transactional
    public void remove(Long userId, Long jobId) {
        savedJobRepository.findByJobIdAndUserId(jobId, userId)
            .ifPresent(savedJobRepository::delete);
    }

    @Transactional(readOnly = true)
    public List<JobResponse> listSaved(Long userId) {
        return savedJobRepository.findAllByUserIdOrderByCreatedAtDesc(userId).stream()
            .map(sj -> jobService.toDto(sj.getJob(), userId))
            .toList();
    }
}
