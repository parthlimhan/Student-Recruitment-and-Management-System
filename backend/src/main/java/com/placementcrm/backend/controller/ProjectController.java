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

import com.placementcrm.backend.dto.ProjectRequest;
import com.placementcrm.backend.dto.ProjectResponse;
import com.placementcrm.backend.service.ProjectService;

@RestController
public class ProjectController {

    @Autowired
    private ProjectService projectService;

    @PostMapping("/students/{studentId}/projects")
    public ProjectResponse addProject(
            @PathVariable Long studentId,
            @RequestBody ProjectRequest request) {

        return projectService.addProject(studentId, request);
    }

    @GetMapping("/students/{studentId}/projects")
    public List<ProjectResponse> getProjectsByStudent(
            @PathVariable Long studentId) {

        return projectService.getProjectsByStudent(studentId);
    }

    @PutMapping("/projects/{projectId}")
    public ProjectResponse updateProject(
            @PathVariable Integer projectId,
            @RequestBody ProjectRequest request) {

        return projectService.updateProject(projectId, request);
    }

    @DeleteMapping("/projects/{projectId}")
    public String deleteProject(
            @PathVariable Integer projectId) {

        projectService.deleteProject(projectId);

        return "Project Deleted Successfully";
    }
}