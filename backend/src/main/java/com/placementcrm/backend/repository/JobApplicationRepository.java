package com.placementcrm.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placementcrm.backend.entity.JobApplication;

public interface JobApplicationRepository
        extends JpaRepository<JobApplication, Long> {

    boolean existsByStudentStudentIdAndJobJobId(
            Long studentId,
            Long jobId
    );

    List<JobApplication> findByStudentStudentId(
            Long studentId
    );

    List<JobApplication> findByJobJobId(
            Long jobId
    );
}