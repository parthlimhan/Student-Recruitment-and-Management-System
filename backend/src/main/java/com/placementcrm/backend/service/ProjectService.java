package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.dto.ProjectRequest;
import com.placementcrm.backend.dto.ProjectResponse;

public interface ProjectService {

    ProjectResponse addProject(Long studentId, ProjectRequest request);

    List<ProjectResponse> getProjectsByStudent(Long studentId);

    ProjectResponse updateProject(Integer projectId, ProjectRequest request);

    void deleteProject(Integer projectId);

}