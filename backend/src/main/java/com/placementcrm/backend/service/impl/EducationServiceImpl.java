package com.placementcrm.backend.service.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.dto.EducationRequest;
import com.placementcrm.backend.dto.EducationResponse;
import com.placementcrm.backend.entity.Education;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.EducationRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.EducationService;
import com.placementcrm.backend.service.ProfileCompletionService;

@Service
public class EducationServiceImpl
        implements EducationService {

    @Autowired
    private EducationRepository educationRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ProfileCompletionService profileCompletionService;

    // =========================================================
    // ADD EDUCATION
    // =========================================================

    @Override
    public EducationResponse addEducation(
            Long studentId,
            EducationRequest request) {

        // -----------------------------------------------------
        // Find student
        // -----------------------------------------------------

        Student student = studentRepository
                .findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Student Not Found"));

        // -----------------------------------------------------
        // Create Education
        // -----------------------------------------------------

        Education education = new Education();

        education.setQualification(
                request.getQualification());

        education.setInstituteName(
                request.getInstituteName());

        education.setBoardOrUniversity(
                request.getBoardOrUniversity());

        education.setPassingYear(
                request.getPassingYear());

        education.setPercentage(
                request.getPercentage());

        // -----------------------------------------------------
        // Connect Education with Student
        // -----------------------------------------------------

        education.setStudent(student);

        // -----------------------------------------------------
        // Save Education
        // -----------------------------------------------------

        Education savedEducation =
                educationRepository.save(education);

        // -----------------------------------------------------
        // Update Profile Completion Percentage
        // -----------------------------------------------------

        Integer profilePercentage =
                profileCompletionService
                        .calculateProfileCompletion(studentId);

        student.setProfilePercentage(
                profilePercentage);

        studentRepository.save(student);

        // -----------------------------------------------------
        // Convert Entity -> Response
        // -----------------------------------------------------

        return convertToResponse(savedEducation);
    }

    // =========================================================
    // GET EDUCATION BY STUDENT
    // =========================================================

    @Override
    public List<EducationResponse> getEducationByStudent(
            Long studentId) {

        // -----------------------------------------------------
        // Check that student exists
        // -----------------------------------------------------

        studentRepository
                .findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Student Not Found"));

        // -----------------------------------------------------
        // Get Education Records
        // -----------------------------------------------------

        List<Education> educationList =
                educationRepository
                        .findByStudentStudentId(studentId);

        // -----------------------------------------------------
        // Convert to Response List
        // -----------------------------------------------------

        List<EducationResponse> responseList =
                new ArrayList<>();

        for (Education education : educationList) {

            responseList.add(
                    convertToResponse(education)
            );
        }

        return responseList;
    }

    // =========================================================
    // UPDATE EDUCATION
    // =========================================================

    @Override
    public EducationResponse updateEducation(
            Integer educationId,
            EducationRequest request) {

        // -----------------------------------------------------
        // Find Education
        // -----------------------------------------------------

        Education education =
                educationRepository
                        .findById(educationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Education Not Found"));

        // -----------------------------------------------------
        // Update Fields
        // -----------------------------------------------------

        education.setQualification(
                request.getQualification());

        education.setInstituteName(
                request.getInstituteName());

        education.setBoardOrUniversity(
                request.getBoardOrUniversity());

        education.setPassingYear(
                request.getPassingYear());

        education.setPercentage(
                request.getPercentage());

        // -----------------------------------------------------
        // Save Updated Education
        // -----------------------------------------------------

        Education updatedEducation =
                educationRepository.save(education);

        // -----------------------------------------------------
        // Update Profile Completion Percentage
        // -----------------------------------------------------

        Long studentId =
                education.getStudent().getStudentId();

        Student student =
                education.getStudent();

        Integer profilePercentage =
                profileCompletionService
                        .calculateProfileCompletion(studentId);

        student.setProfilePercentage(
                profilePercentage);

        studentRepository.save(student);

        // -----------------------------------------------------
        // Convert Entity -> Response
        // -----------------------------------------------------

        return convertToResponse(updatedEducation);
    }

    // =========================================================
    // DELETE EDUCATION
    // =========================================================

    @Override
    public void deleteEducation(
            Integer educationId) {

        // -----------------------------------------------------
        // Find Education
        // -----------------------------------------------------

        Education education =
                educationRepository
                        .findById(educationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Education Not Found"));

        // -----------------------------------------------------
        // Get Student Before Delete
        // -----------------------------------------------------

        Long studentId =
                education.getStudent().getStudentId();

        Student student =
                education.getStudent();

        // -----------------------------------------------------
        // Delete Education
        // -----------------------------------------------------

        educationRepository.delete(education);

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
    // CONVERT EDUCATION -> RESPONSE
    // =========================================================

    private EducationResponse convertToResponse(
            Education education) {

        EducationResponse response =
                new EducationResponse();

        response.setEducationId(
                education.getEducationId());

        response.setQualification(
                education.getQualification());

        response.setInstituteName(
                education.getInstituteName());

        response.setBoardOrUniversity(
                education.getBoardOrUniversity());

        response.setPassingYear(
                education.getPassingYear());

        response.setPercentage(
                education.getPercentage());

        return response;
    }
}