package com.placementcrm.backend.dto;

public class EducationRequest {

    private String qualification;

    private String instituteName;

    private String boardOrUniversity;

    private Integer passingYear;

    private Double percentage;

    // =========================================================
    // CONSTRUCTOR
    // =========================================================

    public EducationRequest() {
    }

    // =========================================================
    // GETTERS AND SETTERS
    // =========================================================

    public String getQualification() {
        return qualification;
    }

    public void setQualification(String qualification) {
        this.qualification = qualification;
    }

    public String getInstituteName() {
        return instituteName;
    }

    public void setInstituteName(String instituteName) {
        this.instituteName = instituteName;
    }

    public String getBoardOrUniversity() {
        return boardOrUniversity;
    }

    public void setBoardOrUniversity(String boardOrUniversity) {
        this.boardOrUniversity = boardOrUniversity;
    }

    public Integer getPassingYear() {
        return passingYear;
    }

    public void setPassingYear(Integer passingYear) {
        this.passingYear = passingYear;
    }

    public Double getPercentage() {
        return percentage;
    }

    public void setPercentage(Double percentage) {
        this.percentage = percentage;
    }
}