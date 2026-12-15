package com.placementcrm.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.placementcrm.backend.dto.EducationRequest;
import com.placementcrm.backend.dto.EducationResponse;
import com.placementcrm.backend.service.EducationService;

@RestController
@RequestMapping
public class EducationController {

    @Autowired
    private EducationService educationService;

    // =========================================================
    // ADD EDUCATION
    // =========================================================

    @PostMapping("/students/{studentId}/educations")
    public EducationResponse addEducation(
            @PathVariable Long studentId,
            @RequestBody EducationRequest request) {

        return educationService.addEducation(
                studentId,
                request);
    }

    // =========================================================
    // GET EDUCATION BY STUDENT
    // =========================================================

    @GetMapping("/students/{studentId}/educations")
    public List<EducationResponse> getEducationByStudent(
            @PathVariable Long studentId) {

        return educationService.getEducationByStudent(
                studentId);
    }

    // =========================================================
    // UPDATE EDUCATION
    // =========================================================

    @PutMapping("/educations/{educationId}")
    public EducationResponse updateEducation(
            @PathVariable Integer educationId,
            @RequestBody EducationRequest request) {

        return educationService.updateEducation(
                educationId,
                request);
    }

    // =========================================================
    // DELETE EDUCATION
    // =========================================================

    @DeleteMapping("/educations/{educationId}")
    public String deleteEducation(
            @PathVariable Integer educationId) {

        educationService.deleteEducation(
                educationId);

        return "Education Deleted Successfully";
    }
}