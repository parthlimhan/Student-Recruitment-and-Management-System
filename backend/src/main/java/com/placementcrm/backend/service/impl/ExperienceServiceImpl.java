package com.placementcrm.backend.service.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.dto.ExperienceRequest;
import com.placementcrm.backend.dto.ExperienceResponse;
import com.placementcrm.backend.entity.Experience;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.ExperienceRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.ExperienceService;
import com.placementcrm.backend.service.ProfileCompletionService;

@Service
public class ExperienceServiceImpl implements ExperienceService {

    @Autowired
    private ExperienceRepository experienceRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ProfileCompletionService profileCompletionService;

    // =========================================================
    // ADD EXPERIENCE
    // =========================================================

    @Override
    public ExperienceResponse addExperience(
            Long studentId,
            ExperienceRequest request) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student Not Found"));

        Experience experience = new Experience();

        experience.setCompanyName(
                request.getCompanyName());

        experience.setJobTitle(
                request.getJobTitle());

        experience.setEmploymentType(
                request.getEmploymentType());

        experience.setStartYear(
                request.getStartYear());

        experience.setEndYear(
                request.getEndYear());

        experience.setJobDescription(
                request.getJobDescription());

        experience.setStudent(student);

        Experience savedExperience =
                experienceRepository.save(experience);

        // -----------------------------------------------------
        // Update Profile Completion Percentage
        // -----------------------------------------------------

        Integer profilePercentage =
                profileCompletionService
                        .calculateProfileCompletion(studentId);

        student.setProfilePercentage(
                profilePercentage);

        studentRepository.save(student);

        return convertToResponse(savedExperience);
    }

    // =========================================================
    // GET EXPERIENCES BY STUDENT
    // =========================================================

    @Override
    public List<ExperienceResponse> getExperiencesByStudent(
            Long studentId) {

        List<Experience> experienceList =
                experienceRepository
                        .findByStudentStudentId(studentId);

        List<ExperienceResponse> responseList =
                new ArrayList<>();

        for (Experience experience : experienceList) {

            ExperienceResponse response =
                    convertToResponse(experience);

            responseList.add(response);
        }

        return responseList;
    }

    // =========================================================
    // UPDATE EXPERIENCE
    // =========================================================

    @Override
    public ExperienceResponse updateExperience(
            Integer experienceId,
            ExperienceRequest request) {

        Experience experience =
                experienceRepository.findById(experienceId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Experience Not Found"));

        experience.setCompanyName(
                request.getCompanyName());

        experience.setJobTitle(
                request.getJobTitle());

        experience.setEmploymentType(
                request.getEmploymentType());

        experience.setStartYear(
                request.getStartYear());

        experience.setEndYear(
                request.getEndYear());

        experience.setJobDescription(
                request.getJobDescription());

        Experience updatedExperience =
                experienceRepository.save(experience);

        // -----------------------------------------------------
        // Update Profile Completion Percentage
        // -----------------------------------------------------

        Long studentId =
                experience.getStudent().getStudentId();

        Student student =
                experience.getStudent();

        Integer profilePercentage =
                profileCompletionService
                        .calculateProfileCompletion(studentId);

        student.setProfilePercentage(
                profilePercentage);

        studentRepository.save(student);

        return convertToResponse(updatedExperience);
    }

    // =========================================================
    // DELETE EXPERIENCE
    // =========================================================

    @Override
    public void deleteExperience(Integer experienceId) {

        Experience experience =
                experienceRepository.findById(experienceId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Experience Not Found"));

        // -----------------------------------------------------
        // Get Student Before Delete
        // -----------------------------------------------------

        Long studentId =
                experience.getStudent().getStudentId();

        Student student =
                experience.getStudent();

        // -----------------------------------------------------
        // Delete Experience
        // -----------------------------------------------------

        experienceRepository.delete(experience);

        // -----------------------------------------------------
        // Update Profile Completion Percentage
        // -----------------------------------------------------

        Integer profilePercentage =
                profileCompletionService
                        .calculateProfileCompletion(studentId);

        student.setProfilePercentage(
                profilePercentage);

        studentRepository.save(student);
    }

    // =========================================================
    // CONVERT EXPERIENCE -> RESPONSE
    // =========================================================

    private ExperienceResponse convertToResponse(
            Experience experience) {

        ExperienceResponse response =
                new ExperienceResponse();

        response.setExperienceId(
                experience.getExperienceId());

        response.setCompanyName(
                experience.getCompanyName());

        response.setJobTitle(
                experience.getJobTitle());

        response.setEmploymentType(
                experience.getEmploymentType());

        response.setStartYear(
                experience.getStartYear());

        response.setEndYear(
                experience.getEndYear());

        response.setJobDescription(
                experience.getJobDescription());

        return response;
    }
}