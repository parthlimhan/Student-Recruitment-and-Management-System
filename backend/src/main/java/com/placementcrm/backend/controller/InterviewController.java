
package com.placementcrm.backend.controller;

import com.placementcrm.backend.dto.InterviewResponse;
import com.placementcrm.backend.entity.Interview;
import com.placementcrm.backend.service.InterviewService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/interviews")
@CrossOrigin(origins = "http://localhost:5173")
public class InterviewController {

    private final InterviewService interviewService;

    public InterviewController(InterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @PostMapping("/application/{applicationId}")
    @ResponseStatus(HttpStatus.CREATED)
    public InterviewResponse scheduleInterview(
            @PathVariable Long applicationId,
            @RequestBody Interview interview) {

        return interviewService.scheduleInterview(applicationId, interview);
    }

    @GetMapping
    public List<InterviewResponse> getAllInterviews() {
        return interviewService.getAllInterviews();
    }
    
    @GetMapping("/application/{applicationId}")
    public List<InterviewResponse> getInterviewsByApplication(
            @PathVariable Long applicationId) {

        return interviewService.getInterviewsByApplication(applicationId);
    }

    @PutMapping("/{interviewId}/status")
    public InterviewResponse updateInterviewStatus(
            @PathVariable Long interviewId,
            @RequestParam String status) {

        return interviewService.updateInterviewStatus(interviewId, status);
    }
    

@PutMapping("/{interviewId}/details")
public InterviewResponse updateInterviewDetails(
        @PathVariable Long interviewId,
        @RequestBody Interview interview) {

    return interviewService.updateInterviewDetails(
            interviewId, interview);
}

}
