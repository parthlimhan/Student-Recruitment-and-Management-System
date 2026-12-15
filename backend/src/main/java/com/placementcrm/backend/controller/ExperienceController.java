package com.placementcrm.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.placementcrm.backend.dto.ExperienceRequest;
import com.placementcrm.backend.dto.ExperienceResponse;
import com.placementcrm.backend.service.ExperienceService;

@RestController
public class ExperienceController {

    @Autowired
    private ExperienceService experienceService;

    @PostMapping("/students/{studentId}/experiences")
    public ExperienceResponse addExperience(
            @PathVariable Long studentId,
            @RequestBody ExperienceRequest request) {

        return experienceService.addExperience(
                studentId,
                request);
    }

    @GetMapping("/students/{studentId}/experiences")
    public List<ExperienceResponse> getExperiencesByStudent(
            @PathVariable Long studentId) {

        return experienceService.getExperiencesByStudent(
                studentId);
    }

    @PutMapping("/experiences/{experienceId}")
    public ExperienceResponse updateExperience(
            @PathVariable Integer experienceId,
            @RequestBody ExperienceRequest request) {

        return experienceService.updateExperience(
                experienceId,
                request);
    }

    @DeleteMapping("/experiences/{experienceId}")
    public String deleteExperience(
            @PathVariable Integer experienceId) {

        experienceService.deleteExperience(
                experienceId);

        return "Experience Deleted Successfully";
    }
}