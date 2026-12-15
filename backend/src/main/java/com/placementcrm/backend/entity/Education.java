package com.placementcrm.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "education")
public class Education {

    // =========================================================
    // PRIMARY KEY
    // =========================================================

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "education_id")
    private Integer educationId;

    // =========================================================
    // EDUCATION DETAILS
    // =========================================================

    @Column(name = "qualification")
    private String qualification;

    @Column(name = "institute_name")
    private String instituteName;

    @Column(name = "board_or_university")
    private String boardOrUniversity;

    @Column(name = "passing_year")
    private Integer passingYear;

    @Column(name = "percentage")
    private Double percentage;

    // =========================================================
    // STUDENT RELATIONSHIP
    // =========================================================

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    // =========================================================
    // CONSTRUCTOR
    // =========================================================

    public Education() {
    }

    // =========================================================
    // GETTERS AND SETTERS
    // =========================================================

    public Integer getEducationId() {
        return educationId;
    }

    public void setEducationId(Integer educationId) {
        this.educationId = educationId;
    }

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

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }
}