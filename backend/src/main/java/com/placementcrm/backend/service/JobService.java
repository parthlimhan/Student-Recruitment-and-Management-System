
package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.entity.Job;

public interface JobService {

    List<Job> getAllJobs();

    List<Job> getActiveJobs();

    Job getJobById(Long jobId);

    Job createJob(Job job);

    Job updateJob(Long jobId, Job job);

    void deleteJob(Long jobId);
}
