
package com.placementcrm.backend.dto;

import com.placementcrm.backend.entity.Student;

public class StudentApprovalResponse {

    private Long studentId;
    private String registrationNumber;
    private String firstName;
    private String lastName;
    private String email;
    private Integer experienceYears;
    private String currentLocation;
    private Integer profilePercentage;
    private String approvalStatus;
    private String accountStatus;

    public StudentApprovalResponse(Student student) {
        this.studentId = student.getStudentId();
        this.registrationNumber = student.getRegistrationNumber();
        this.firstName = student.getFirstName();
        this.lastName = student.getLastName();
        this.email = student.getEmail();
        this.experienceYears = student.getExperienceYears();
        this.currentLocation = student.getCurrentLocation();
        this.profilePercentage = student.getProfilePercentage();
        this.approvalStatus = student.getApprovalStatus();
        this.accountStatus = student.getAccountStatus();
    }

    public Long getStudentId() {
        return studentId;
    }

    public String getRegistrationNumber() {
        return registrationNumber;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getEmail() {
        return email;
    }

    public Integer getExperienceYears() {
        return experienceYears;
    }

    public String getCurrentLocation() {
        return currentLocation;
    }

    public Integer getProfilePercentage() {
        return profilePercentage;
    }

    public String getApprovalStatus() {
        return approvalStatus;
    }

    public String getAccountStatus() {
        return accountStatus;
    }
}