package com.placementcrm.backend.dto;

public class JobApplicationUpdateRequest {

    private Boolean experienced;

    private Boolean readyToRelocate;

    private String workedOn;

    private String status;

    public JobApplicationUpdateRequest() {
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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}