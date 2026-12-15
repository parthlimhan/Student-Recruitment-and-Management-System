package com.placementcrm.backend.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.entity.Education;
import com.placementcrm.backend.entity.Experience;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.EducationRepository;
import com.placementcrm.backend.repository.ExperienceRepository;
import com.placementcrm.backend.repository.ResumeRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.ProfileCompletionService;

@Service
public class ProfileCompletionServiceImpl
        implements ProfileCompletionService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private EducationRepository educationRepository;

    @Autowired
    private ExperienceRepository experienceRepository;

    @Autowired
    private ResumeRepository resumeRepository;

    @Override
    public Integer calculateProfileCompletion(Long studentId) {

        Student student = studentRepository
                .findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student Not Found"));

        int completedSections = 0;
        int totalSections = 8;

        // =========================================================
        // 1. PERSONAL INFORMATION
        // =========================================================

        if (isNotEmpty(student.getFirstName())
                && isNotEmpty(student.getLastName())
                && student.getDateOfBirth() != null
                && isNotEmpty(student.getContactNumber())
                && isNotEmpty(student.getCurrentLocation())) {

            completedSections++;
        }

        // =========================================================
        // 2. EDUCATION
        // =========================================================

        List<Education> educations =
                educationRepository
                        .findByStudentStudentId(studentId);

        if (educations != null && !educations.isEmpty()) {
            completedSections++;
        }

        // =========================================================
        // 3. TECHNICAL SKILLS
        // =========================================================

        if (isNotEmpty(student.getTechnicalSkills())) {
            completedSections++;
        }

        // =========================================================
        // 4. SOFT SKILLS
        // =========================================================

        if (isNotEmpty(student.getSoftSkills())) {
            completedSections++;
        }

        // =========================================================
        // 5. HOBBIES / INTERESTS
        // =========================================================

        if (isNotEmpty(student.getHobbies())
                || isNotEmpty(student.getInterests())) {

            completedSections++;
        }

        // =========================================================
        // 6. EXPERIENCE
        // =========================================================

        List<Experience> experiences =
                experienceRepository
                        .findByStudentStudentId(studentId);

        if (experiences != null && !experiences.isEmpty()) {
            completedSections++;
        }

        // =========================================================
        // 7. PREFERRED JOB ROLE / LOCATION
        // =========================================================

        if (isNotEmpty(student.getPreferredJobRole())
                && isNotEmpty(student.getPreferredJobLocation())) {

            completedSections++;
        }

        // =========================================================
        // 8. RESUME
        // =========================================================

        if (resumeRepository
                .findByStudentStudentId(studentId)
                .isPresent()) {

            completedSections++;
        }

        // =========================================================
        // CALCULATE PERCENTAGE
        // =========================================================

        return (completedSections * 100) / totalSections;
    }

    // =========================================================
    // CHECK STRING
    // =========================================================

    private boolean isNotEmpty(String value) {

        return value != null
                && !value.trim().isEmpty();
    }
}