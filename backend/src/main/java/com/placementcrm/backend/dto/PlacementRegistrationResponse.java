
package com.placementcrm.backend.dto;

import java.time.LocalDateTime;

import com.placementcrm.backend.entity.PlacementRegistration;

public class PlacementRegistrationResponse {

    private Long placementRegistrationId;
    private Long studentId;
    private String studentName;
    private String status;
    private LocalDateTime registrationDate;
    private String rejectionRemarks;

    public PlacementRegistrationResponse(
            PlacementRegistration registration) {

        this.placementRegistrationId =
                registration.getPlacementRegistrationId();

        this.studentId =
                registration.getStudent().getStudentId();

        this.studentName =
                registration.getStudent().getFirstName() + " " +
                registration.getStudent().getLastName();

        this.status = registration.getStatus();

        this.registrationDate =
                registration.getRegistrationDate();

        this.rejectionRemarks =
                registration.getRejectionRemarks();
    }

    public Long getPlacementRegistrationId() {
        return placementRegistrationId;
    }

    public Long getStudentId() {
        return studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getRegistrationDate() {
        return registrationDate;
    }

    public String getRejectionRemarks() {
        return rejectionRemarks;
    }
}