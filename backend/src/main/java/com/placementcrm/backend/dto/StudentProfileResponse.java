package com.placementcrm.backend.dto;

import java.time.LocalDate;

public class StudentProfileResponse {

    private Long studentId;
    private String registrationNumber;
    private String firstName;
    private String lastName;
    private LocalDate dateOfBirth;
    private String email;
    private String contactNumber;
    private String currentLocation;
    private Integer experienceYears;
    private String technicalSkills;
    private String softSkills;
    private String hobbies;
    private String interests;
    private String preferredJobRole;
    private String preferredJobLocation;
    private Integer profilePercentage;
    private String approvalStatus;
    private String accountStatus;

    public StudentProfileResponse() {
    }

    public StudentProfileResponse(
            Long studentId,
            String registrationNumber,
            String firstName,
            String lastName,
            LocalDate dateOfBirth,
            String email,
            String contactNumber,
            String currentLocation,
            Integer experienceYears,
            String technicalSkills,
            String softSkills,
            String hobbies,
            String interests,
            String preferredJobRole,
            String preferredJobLocation,
            Integer profilePercentage,
            String approvalStatus,
            String accountStatus) {

        this.studentId = studentId;
        this.registrationNumber = registrationNumber;
        this.firstName = firstName;
        this.lastName = lastName;
        this.dateOfBirth = dateOfBirth;
        this.email = email;
        this.contactNumber = contactNumber;
        this.currentLocation = currentLocation;
        this.experienceYears = experienceYears;
        this.technicalSkills = technicalSkills;
        this.softSkills = softSkills;
        this.hobbies = hobbies;
        this.interests = interests;
        this.preferredJobRole = preferredJobRole;
        this.preferredJobLocation = preferredJobLocation;
        this.profilePercentage = profilePercentage;
        this.approvalStatus = approvalStatus;
        this.accountStatus = accountStatus;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getRegistrationNumber() {
        return registrationNumber;
    }

    public void setRegistrationNumber(String registrationNumber) {
        this.registrationNumber = registrationNumber;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public LocalDate getDateOfBirth() {
        return dateOfBirth;
    }

    public void setDateOfBirth(LocalDate dateOfBirth) {
        this.dateOfBirth = dateOfBirth;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getContactNumber() {
        return contactNumber;
    }

    public void setContactNumber(String contactNumber) {
        this.contactNumber = contactNumber;
    }

    public String getCurrentLocation() {
        return currentLocation;
    }

    public void setCurrentLocation(String currentLocation) {
        this.currentLocation = currentLocation;
    }

    public Integer getExperienceYears() {
        return experienceYears;
    }

    public void setExperienceYears(Integer experienceYears) {
        this.experienceYears = experienceYears;
    }

    public String getTechnicalSkills() {
        return technicalSkills;
    }

    public void setTechnicalSkills(String technicalSkills) {
        this.technicalSkills = technicalSkills;
    }

    public String getSoftSkills() {
        return softSkills;
    }

    public void setSoftSkills(String softSkills) {
        this.softSkills = softSkills;
    }

    public String getHobbies() {
        return hobbies;
    }

    public void setHobbies(String hobbies) {
        this.hobbies = hobbies;
    }

    public String getInterests() {
        return interests;
    }

    public void setInterests(String interests) {
        this.interests = interests;
    }

    public String getPreferredJobRole() {
        return preferredJobRole;
    }

    public void setPreferredJobRole(String preferredJobRole) {
        this.preferredJobRole = preferredJobRole;
    }

    public String getPreferredJobLocation() {
        return preferredJobLocation;
    }

    public void setPreferredJobLocation(String preferredJobLocation) {
        this.preferredJobLocation = preferredJobLocation;
    }

    public Integer getProfilePercentage() {
        return profilePercentage;
    }

    public void setProfilePercentage(Integer profilePercentage) {
        this.profilePercentage = profilePercentage;
    }

    public String getApprovalStatus() {
        return approvalStatus;
    }

    public void setApprovalStatus(String approvalStatus) {
        this.approvalStatus = approvalStatus;
    }

    public String getAccountStatus() {
        return accountStatus;
    }

    public void setAccountStatus(String accountStatus) {
        this.accountStatus = accountStatus;
    }
}