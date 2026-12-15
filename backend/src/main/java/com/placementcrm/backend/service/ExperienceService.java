package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.dto.ExperienceRequest;
import com.placementcrm.backend.dto.ExperienceResponse;

public interface ExperienceService {

    ExperienceResponse addExperience(
            Long studentId,
            ExperienceRequest request);

    List<ExperienceResponse> getExperiencesByStudent(
            Long studentId);

    ExperienceResponse updateExperience(
            Integer experienceId,
            ExperienceRequest request);

    void deleteExperience(Integer experienceId);
}