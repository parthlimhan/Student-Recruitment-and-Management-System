
package com.placementcrm.backend.service.impl;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.placementcrm.backend.dto.JobApplicationRequest;
import com.placementcrm.backend.dto.JobApplicationResponse;
import com.placementcrm.backend.dto.JobApplicationUpdateRequest;
import com.placementcrm.backend.entity.Education;
import com.placementcrm.backend.entity.Job;
import com.placementcrm.backend.entity.JobApplication;
import com.placementcrm.backend.entity.PlacementRegistration;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.EducationRepository;
import com.placementcrm.backend.repository.JobApplicationRepository;
import com.placementcrm.backend.repository.JobRepository;
import com.placementcrm.backend.repository.PlacementRegistrationRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.JobApplicationService;

@Service
public class JobApplicationServiceImpl implements JobApplicationService {

    @Autowired
    private JobApplicationRepository applicationRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private PlacementRegistrationRepository placementRegistrationRepository;

    @Autowired
    private EducationRepository educationRepository;

    private final String uploadDirectory = "uploads/resumes";

    // Apply for a job
    @Override
    public JobApplicationResponse applyForJob(
            JobApplicationRequest request,
            MultipartFile resume) {

        // Find student
        Student student = studentRepository.findById(
                request.getStudentId()
        ).orElseThrow(() ->
                new RuntimeException("Student Not Found")
        );

        // Find job
        Job job = jobRepository.findById(
                request.getJobId()
        ).orElseThrow(() ->
                new RuntimeException("Job Not Found")
        );

        // Check whether the job is active
        if (!"ACTIVE".equalsIgnoreCase(job.getStatus())) {
            throw new RuntimeException("This job is not active.");
        }

        // Check latest placement registration
        PlacementRegistration placementRegistration =
                placementRegistrationRepository
                        .findFirstByStudentStudentIdOrderByPlacementRegistrationIdDesc(
                                request.getStudentId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "You must register for placement "
                                        + "before applying for jobs."
                                )
                        );

        if (!"APPROVED".equalsIgnoreCase(
                placementRegistration.getStatus())) {

            throw new RuntimeException(
                    "Your latest placement registration must be APPROVED "
                    + "before applying for jobs."
            );
        }

        // Check for duplicate applications
        boolean alreadyApplied =
                applicationRepository
                        .existsByStudentStudentIdAndJobJobId(
                                request.getStudentId(),
                                request.getJobId()
                        );

        if (alreadyApplied) {
            throw new RuntimeException(
                    "You have already applied for this job."
            );
        }

        // Check minimum experience
        Integer studentExperience = student.getExperienceYears();

        if (studentExperience == null) {
            studentExperience = 0;
        }

        Integer minimumExperience = job.getMinimumExperience();

        if (minimumExperience != null
                && studentExperience < minimumExperience) {

            throw new RuntimeException(
                    "You are not eligible for this job. "
                    + "Minimum experience required: "
                    + minimumExperience + " years."
            );
        }

        // Check required qualification
        String requiredQualification = job.getMinimumQualification();

        if (requiredQualification != null
                && !requiredQualification.isBlank()) {

            List<Education> educations =
                    educationRepository.findByStudentStudentId(
                            request.getStudentId());

            boolean qualificationMatched = educations.stream()
                    .anyMatch(education ->
                            education.getQualification() != null
                            && education.getQualification()
                                    .toLowerCase()
                                    .contains(
                                            requiredQualification
                                                    .trim()
                                                    .toLowerCase()
                                    )
                    );

            if (!qualificationMatched) {
                throw new RuntimeException(
                        "You do not meet the required qualification: "
                        + requiredQualification
                );
            }
        }

        // Check must-have technical skills
        String mustHaveSkills = job.getMustHaveSkills();
        String studentSkills = student.getTechnicalSkills();

        if (mustHaveSkills != null && !mustHaveSkills.isBlank()) {

            if (studentSkills == null || studentSkills.isBlank()) {
                throw new RuntimeException(
                        "Please add your technical skills before applying."
                );
            }

            String[] requiredSkills = mustHaveSkills.split("[,;]");

            for (String skill : requiredSkills) {
                String requiredSkill = skill.trim();

                if (!requiredSkill.isEmpty()
                        && !containsSkill(studentSkills, requiredSkill)) {

                    throw new RuntimeException(
                            "Missing required technical skill: "
                            + requiredSkill
                    );
                }
            }
        }

        // Check resume is provided
        if (resume == null || resume.isEmpty()) {
            throw new RuntimeException("Resume is required.");
        }

        // Validate resume file name
        String originalFileName = resume.getOriginalFilename();

        if (originalFileName == null || originalFileName.isBlank()) {
            throw new RuntimeException("Invalid resume file.");
        }

        String lowerFileName = originalFileName.toLowerCase();

        // Validate resume extension
        if (!lowerFileName.endsWith(".pdf")
                && !lowerFileName.endsWith(".doc")
                && !lowerFileName.endsWith(".docx")) {

            throw new RuntimeException(
                    "Only PDF, DOC and DOCX files are allowed."
            );
        }

        try {
            // Create resume upload directory
            Path uploadPath = Paths.get(uploadDirectory);
            Files.createDirectories(uploadPath);

            // Preserve extension but use a unique stored file name
            int dotIndex = originalFileName.lastIndexOf(".");
            String extension = originalFileName.substring(dotIndex);

            String savedFileName =
                    UUID.randomUUID().toString() + extension;

            Path filePath = uploadPath.resolve(savedFileName);

            // Save resume
            Files.copy(
                    resume.getInputStream(),
                    filePath,
                    StandardCopyOption.REPLACE_EXISTING
            );

            // Create application
            JobApplication application = new JobApplication();

            application.setStudent(student);
            application.setJob(job);
            application.setExperienced(request.getExperienced());
            application.setReadyToRelocate(request.getReadyToRelocate());
            application.setWorkedOn(request.getWorkedOn());
            application.setStatus("PENDING");
            application.setAppliedAt(LocalDateTime.now());
            application.setResumeFileName(originalFileName);
            application.setResumeFilePath(filePath.toString());

            // Save application
            JobApplication saved =
                    applicationRepository.save(application);

            return convertToResponse(saved);

        } catch (IOException e) {
            throw new RuntimeException("Unable to save resume.", e);
        }
    }

    // Checks a skill as a separate comma/semicolon-separated item
    private boolean containsSkill(
            String studentSkills,
            String requiredSkill) {

        String[] skills = studentSkills.split("[,;]");

        for (String skill : skills) {
            if (skill.trim().equalsIgnoreCase(requiredSkill.trim())) {
                return true;
            }
        }

        return false;
    }

    // Get applications submitted by a student
    @Override
    public List<JobApplicationResponse> getStudentApplications(
            Long studentId) {

        return applicationRepository
                .findByStudentStudentId(studentId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get applicants for a job
    @Override
    public List<JobApplicationResponse> getJobApplications(
            Long jobId) {

        return applicationRepository
                .findByJobJobId(jobId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get all applications for the Admin Dashboard
    @Override
    public List<JobApplicationResponse> getAllApplications() {

        return applicationRepository
                .findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Update application details and status
    @Override
    public JobApplicationResponse updateApplication(
            Long applicationId,
            JobApplicationUpdateRequest request) {

        JobApplication application = applicationRepository
                .findById(applicationId)
                .orElseThrow(() ->
                        new RuntimeException("Application Not Found")
                );

        // Update experienced field when provided
        if (request.getExperienced() != null) {
            application.setExperienced(request.getExperienced());
        }

        // Update relocation preference when provided
        if (request.getReadyToRelocate() != null) {
            application.setReadyToRelocate(
                    request.getReadyToRelocate()
            );
        }

        // Update work/project details when provided
        if (request.getWorkedOn() != null) {
            application.setWorkedOn(request.getWorkedOn());
        }

        // Validate and update application status
        if (request.getStatus() != null
                && !request.getStatus().isBlank()) {

            String newStatus = request.getStatus()
                    .trim()
                    .toUpperCase();

            if (!newStatus.equals("PENDING")
                    && !newStatus.equals("SHORTLISTED")
                    && !newStatus.equals("REJECTED")
                    && !newStatus.equals("SELECTED")) {

                throw new RuntimeException(
                        "Invalid application status. Allowed values: "
                        + "PENDING, SHORTLISTED, REJECTED, SELECTED."
                );
            }

            application.setStatus(newStatus);
        }

        JobApplication updated =
                applicationRepository.save(application);

        return convertToResponse(updated);
    }

    // Convert entity to response DTO
    private JobApplicationResponse convertToResponse(
            JobApplication application) {

        JobApplicationResponse response = new JobApplicationResponse();

        response.setApplicationId(application.getApplicationId());

        response.setStudentId(
                application.getStudent().getStudentId()
        );

        response.setJobId(
                application.getJob().getJobId()
        );

        response.setJobCode(
                application.getJob().getJobCode()
        );

        response.setCompanyName(
                application.getJob().getCompanyName()
        );

        response.setStatus(application.getStatus());

        response.setExperienced(application.getExperienced());

        response.setReadyToRelocate(
                application.getReadyToRelocate()
        );

        response.setWorkedOn(application.getWorkedOn());

        response.setAppliedAt(application.getAppliedAt());

        response.setResumeFileName(
                application.getResumeFileName()
        );

        response.setResumeFilePath(
                application.getResumeFilePath()
        );

        return response;
    }
}
