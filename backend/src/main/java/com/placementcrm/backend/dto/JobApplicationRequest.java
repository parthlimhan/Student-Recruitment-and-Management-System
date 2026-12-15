package com.placementcrm.backend.dto;

public class JobApplicationRequest {

    private Long studentId;
    private Long jobId;

    private Boolean experienced;

    private Boolean readyToRelocate;

    private String workedOn;

    public JobApplicationRequest() {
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
}