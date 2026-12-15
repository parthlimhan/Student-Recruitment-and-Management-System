
package com.placementcrm.backend.dto;

import java.time.LocalDateTime;

public class InterviewResponse {

    private Long interviewId;
    private Long applicationId;
    private LocalDateTime interviewDateTime;
    private String interviewMode;
    private String meetingLink;
    private String interviewLocation;
    private String notes;
    private String status;

    // New fields
    private String interviewRound;
    private String interviewerName;
    private String attendance;
    private String feedback;
    private String interviewResult;

    public InterviewResponse() {
    }

    public InterviewResponse(
            Long interviewId,
            Long applicationId,
            LocalDateTime interviewDateTime,
            String interviewMode,
            String meetingLink,
            String interviewLocation,
            String notes,
            String status,
            String interviewRound,
            String interviewerName,
            String attendance,
            String feedback,
            String interviewResult) {

        this.interviewId = interviewId;
        this.applicationId = applicationId;
        this.interviewDateTime = interviewDateTime;
        this.interviewMode = interviewMode;
        this.meetingLink = meetingLink;
        this.interviewLocation = interviewLocation;
        this.notes = notes;
        this.status = status;
        this.interviewRound = interviewRound;
        this.interviewerName = interviewerName;
        this.attendance = attendance;
        this.feedback = feedback;
        this.interviewResult = interviewResult;
    }

    public Long getInterviewId() {
        return interviewId;
    }

    public Long getApplicationId() {
        return applicationId;
    }

    public LocalDateTime getInterviewDateTime() {
        return interviewDateTime;
    }

    public String getInterviewMode() {
        return interviewMode;
    }

    public String getMeetingLink() {
        return meetingLink;
    }

    public String getInterviewLocation() {
        return interviewLocation;
    }

    public String getNotes() {
        return notes;
    }

    public String getStatus() {
        return status;
    }

    public String getInterviewRound() {
        return interviewRound;
    }

    public String getInterviewerName() {
        return interviewerName;
    }

    public String getAttendance() {
        return attendance;
    }

    public String getFeedback() {
        return feedback;
    }

    public String getInterviewResult() {
        return interviewResult;
    }
}
