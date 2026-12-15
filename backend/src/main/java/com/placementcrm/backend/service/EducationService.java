package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.dto.EducationRequest;
import com.placementcrm.backend.dto.EducationResponse;

public interface EducationService {

    EducationResponse addEducation(
            Long studentId,
            EducationRequest request);

    List<EducationResponse> getEducationByStudent(
            Long studentId);

    EducationResponse updateEducation(
            Integer educationId,
            EducationRequest request);

    void deleteEducation(
            Integer educationId);
}