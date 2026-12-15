package com.placementcrm.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "job")
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "job_id")
    private Long jobId;
    
    @Column(name = "job_title", nullable = false)
    private String jobTitle;

    @Column(name = "job_code", unique = true, nullable = false)
    private String jobCode;

    @Column(name = "company_name", nullable = false)
    private String companyName;

    @Column(name = "vacancy")
    private Integer vacancy;

    @Column(name = "location")
    private String location;

    @Column(name = "package_amount")
    private String packageAmount;

    @Column(name = "must_have_skills")
    private String mustHaveSkills;

    @Column(name = "good_to_have_skills")
    private String goodToHaveSkills;

    @Column(name = "job_description", columnDefinition = "TEXT")
    private String jobDescription;

    @Column(name = "required_skills")
    private String requiredSkills;

    @Column(name = "key_responsibilities", columnDefinition = "TEXT")
    private String keyResponsibilities;

    @Column(name = "industry_type")
    private String industryType;

    @Column(name = "department")
    private String department;

    @Column(name = "role")
    private String role;

    @Column(name = "employment_type")
    private String employmentType;

    @Column(name = "minimum_experience")
    private Integer minimumExperience;

    @Column(name = "status")
    private String status;
    
    @Column(name = "minimum_qualification")
    private String minimumQualification;

    public String getMinimumQualification() {
        return minimumQualification;
    }

    public void setMinimumQualification(String minimumQualification) {
        this.minimumQualification = minimumQualification;
    }

    public Job() {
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

    public Integer getVacancy() {
        return vacancy;
    }

    public void setVacancy(Integer vacancy) {
        this.vacancy = vacancy;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getPackageAmount() {
        return packageAmount;
    }

    public void setPackageAmount(String packageAmount) {
        this.packageAmount = packageAmount;
    }

    public String getMustHaveSkills() {
        return mustHaveSkills;
    }

    public void setMustHaveSkills(String mustHaveSkills) {
        this.mustHaveSkills = mustHaveSkills;
    }

    public String getGoodToHaveSkills() {
        return goodToHaveSkills;
    }

    public void setGoodToHaveSkills(String goodToHaveSkills) {
        this.goodToHaveSkills = goodToHaveSkills;
    }

    public String getJobDescription() {
        return jobDescription;
    }

    public void setJobDescription(String jobDescription) {
        this.jobDescription = jobDescription;
    }

    public String getRequiredSkills() {
        return requiredSkills;
    }

    public void setRequiredSkills(String requiredSkills) {
        this.requiredSkills = requiredSkills;
    }

    public String getKeyResponsibilities() {
        return keyResponsibilities;
    }

    public void setKeyResponsibilities(String keyResponsibilities) {
        this.keyResponsibilities = keyResponsibilities;
    }

    public String getIndustryType() {
        return industryType;
    }

    public void setIndustryType(String industryType) {
        this.industryType = industryType;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getEmploymentType() {
        return employmentType;
    }

    public void setEmploymentType(String employmentType) {
        this.employmentType = employmentType;
    }

    public Integer getMinimumExperience() {
        return minimumExperience;
    }

    public void setMinimumExperience(Integer minimumExperience) {
        this.minimumExperience = minimumExperience;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
    
    public String getJobTitle() {
        return jobTitle;
    }

    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }
}     