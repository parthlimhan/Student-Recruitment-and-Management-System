
package com.placementcrm.backend.service;

import com.placementcrm.backend.dto.InterviewResponse;
import com.placementcrm.backend.entity.Interview;

import java.util.List;

public interface InterviewService {

    // Schedule a new interview
    InterviewResponse scheduleInterview(Long applicationId, Interview interview);

    // Get all interviews for an application
    List<InterviewResponse> getInterviewsByApplication(Long applicationId);

    // Update interview status
    InterviewResponse updateInterviewStatus(Long interviewId, String status);

    // Update interview details, attendance, feedback and result
    InterviewResponse updateInterviewDetails(Long interviewId, Interview interview);

    List<InterviewResponse> getAllInterviews();
}

