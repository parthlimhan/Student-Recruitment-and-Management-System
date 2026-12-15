
package com.placementcrm.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.placementcrm.backend.dto.JobApplicationRequest;
import com.placementcrm.backend.dto.JobApplicationResponse;
import com.placementcrm.backend.dto.JobApplicationUpdateRequest;
import com.placementcrm.backend.service.JobApplicationService;

@RestController
@RequestMapping("/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class JobApplicationController {

    @Autowired
    private JobApplicationService applicationService;

    // Apply for a job with resume
    @PostMapping(consumes = "multipart/form-data")
    public JobApplicationResponse applyForJob(
            @RequestParam("studentId") Long studentId,
            @RequestParam("jobId") Long jobId,
            @RequestParam("experienced") Boolean experienced,
            @RequestParam("readyToRelocate") Boolean readyToRelocate,
            @RequestParam("workedOn") String workedOn,
            @RequestParam("resume") MultipartFile resume) {

        JobApplicationRequest request = new JobApplicationRequest();

        request.setStudentId(studentId);
        request.setJobId(jobId);
        request.setExperienced(experienced);
        request.setReadyToRelocate(readyToRelocate);
        request.setWorkedOn(workedOn);

        return applicationService.applyForJob(request, resume);
    }

    // Get applications submitted by a student
    @GetMapping("/student/{studentId}")
    public List<JobApplicationResponse> getStudentApplications(
            @PathVariable Long studentId) {

        return applicationService.getStudentApplications(studentId);
    }

    // Get applicants for a particular job
    @GetMapping("/job/{jobId}")
    public List<JobApplicationResponse> getJobApplications(
            @PathVariable Long jobId) {

        return applicationService.getJobApplications(jobId);
    }

    // Get all applications for the Admin Dashboard
    @GetMapping
    public List<JobApplicationResponse> getAllApplications() {

        return applicationService.getAllApplications();
    }

    // Update application details or status
    @PutMapping("/{applicationId}")
    public JobApplicationResponse updateApplication(
            @PathVariable Long applicationId,
            @RequestBody JobApplicationUpdateRequest request) {

        return applicationService.updateApplication(
                applicationId,
                request);
    }
}
