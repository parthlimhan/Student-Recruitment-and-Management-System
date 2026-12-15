package com.placementcrm.backend.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(
    name = "job_application",
    uniqueConstraints = {
        @UniqueConstraint(
            name = "uk_student_job",
            columnNames = {"student_id", "job_id"}
        )
    }
)
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "application_id")
    private Long applicationId;

    // =========================================================
    // STUDENT
    // =========================================================

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
        name = "student_id",
        nullable = false
    )
    private Student student;

    // =========================================================
    // JOB
    // =========================================================

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
        name = "job_id",
        nullable = false
    )
    private Job job;

    // =========================================================
    // APPLICATION DETAILS
    // =========================================================

    @Column(name = "experienced")
    private Boolean experienced;

    @Column(name = "ready_to_relocate")
    private Boolean readyToRelocate;

    @Column(
        name = "worked_on",
        columnDefinition = "TEXT"
    )
    private String workedOn;

    @Column(name = "status")
    private String status;

    @Column(name = "applied_at")
    private LocalDateTime appliedAt;

    // =========================================================
    // RESUME
    // =========================================================

    @Column(name = "resume_file_name")
    private String resumeFileName;

    @Column(name = "resume_file_path")
    private String resumeFilePath;

    // =========================================================
    // CONSTRUCTOR
    // =========================================================

    public JobApplication() {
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

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public Job getJob() {
        return job;
    }

    public void setJob(Job job) {
        this.job = job;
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

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setAppliedAt(LocalDateTime appliedAt) {
        this.appliedAt = appliedAt;
    }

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