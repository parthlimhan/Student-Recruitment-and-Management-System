
package com.placementcrm.backend.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.entity.Job;
import com.placementcrm.backend.repository.JobRepository;
import com.placementcrm.backend.service.JobService;

@Service
public class JobServiceImpl implements JobService {

    @Autowired
    private JobRepository jobRepository;

    @Override
    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    @Override
    public List<Job> getActiveJobs() {
        return jobRepository.findByStatus("ACTIVE");
    }

    @Override
    public Job getJobById(Long jobId) {
        return jobRepository.findById(jobId)
                .orElseThrow(() ->
                        new RuntimeException("Job Not Found"));
    }

    @Override
    public Job createJob(Job job) {

        if (job.getJobCode() == null || job.getJobCode().isBlank()) {
            throw new RuntimeException("Job Code is required");
        }

        if (jobRepository.existsByJobCode(job.getJobCode())) {
            throw new RuntimeException("Job Code already exists");
        }

        // Set job title using the job role
        if (job.getRole() != null && !job.getRole().isBlank()) {
            job.setJobTitle(job.getRole());
        } else {
            job.setJobTitle(job.getJobCode());
        }

        if (job.getStatus() == null || job.getStatus().isBlank()) {
            job.setStatus("ACTIVE");
        }

        return jobRepository.save(job);
    }

    @Override
    public Job updateJob(Long jobId, Job updatedJob) {

        Job existingJob = getJobById(jobId);

        if (updatedJob.getJobCode() == null ||
                updatedJob.getJobCode().isBlank()) {
            updatedJob.setJobCode(existingJob.getJobCode());
        }

        if (!existingJob.getJobCode().equals(updatedJob.getJobCode())
                && jobRepository.existsByJobCode(updatedJob.getJobCode())) {
            throw new RuntimeException("Job Code already exists");
        }

        // Keep job title synchronized with role
        if (updatedJob.getRole() != null &&
                !updatedJob.getRole().isBlank()) {
            updatedJob.setJobTitle(updatedJob.getRole());
        } else {
            updatedJob.setJobTitle(existingJob.getJobTitle());
        }

        updatedJob.setJobId(jobId);

        return jobRepository.save(updatedJob);
    }

    @Override
    public void deleteJob(Long jobId) {
        Job existingJob = getJobById(jobId);
        jobRepository.delete(existingJob);
    }
}
