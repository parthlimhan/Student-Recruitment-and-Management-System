package com.placementcrm.backend.dto;

import java.time.LocalDateTime;

public class JobApplicationResponse {

    private Long applicationId;

    private Long studentId;

    private Long jobId;

    private String jobCode;

    private String companyName;

    private String status;

    private Boolean experienced;

    private Boolean readyToRelocate;

    private String workedOn;

    private LocalDateTime appliedAt;

    // =========================================================
    // RESUME
    // =========================================================

    private String resumeFileName;

    private String resumeFilePath;

    // =========================================================
    // CONSTRUCTOR
    // =========================================================

    public JobApplicationResponse() {
    }

    // =========================================================
    // GETTERS / SETTERS
    // =========================================================

    public Long getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(Long applicationId) {
        this.applicationId = applicationId;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public Long getJobId() {
        return jobId;
    }

    public void setJobId(Long jobId) {
        this.jobId = jobId;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Boolean getExperienced() {
        return experienced;
    }

    public void setExperienced(Boolean experienced) {
        this.experienced = experienced;
    }

    public Boolean getReadyToRelocate() {
        return readyToRelocate;
    }

    public void setReadyToRelocate(Boolean readyToRelocate) {
        this.readyToRelocate = readyToRelocate;
    }

    public String getWorkedOn() {
        return workedOn;
    }

    public void setWorkedOn(String workedOn) {
        this.workedOn = workedOn;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setAppliedAt(LocalDateTime appliedAt) {
        this.appliedAt = appliedAt;
    }

    // =========================================================
    // RESUME GETTERS / SETTERS
    // =========================================================

    public String getResumeFileName() {
        return resumeFileName;
    }

    public void setResumeFileName(String resumeFileName) {
        this.resumeFileName = resumeFileName;
    }

    public String getResumeFilePath() {
        return resumeFilePath;
    }

    public void setResumeFilePath(String resumeFilePath) {
        this.resumeFilePath = resumeFilePath;
    }
}