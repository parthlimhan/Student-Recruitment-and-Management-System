
package com.placementcrm.backend.service;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.placementcrm.backend.dto.JobApplicationRequest;
import com.placementcrm.backend.dto.JobApplicationResponse;
import com.placementcrm.backend.dto.JobApplicationUpdateRequest;

public interface JobApplicationService {

    JobApplicationResponse applyForJob(
            JobApplicationRequest request,
            MultipartFile resume);

    List<JobApplicationResponse> getStudentApplications(
            Long studentId);

    List<JobApplicationResponse> getJobApplications(
            Long jobId);

    // Get all applications for the Admin Dashboard
    List<JobApplicationResponse> getAllApplications();

    JobApplicationResponse updateApplication(
            Long applicationId,
            JobApplicationUpdateRequest request);
}
