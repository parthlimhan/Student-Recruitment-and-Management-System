package com.placementcrm.backend.service.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.dto.ProjectRequest;
import com.placementcrm.backend.dto.ProjectResponse;
import com.placementcrm.backend.entity.Project;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.ProjectRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.ProjectService;

@Service
public class ProjectServiceImpl implements ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public ProjectResponse addProject(Long studentId, ProjectRequest request) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student Not Found"));

        Project project = new Project();

        project.setProjectTitle(request.getProjectTitle());
        project.setProjectDescription(request.getProjectDescription());
        project.setTechnologiesUsed(request.getTechnologiesUsed());
        project.setProjectLink(request.getProjectLink());

        project.setStudent(student);

        Project savedProject = projectRepository.save(project);

        ProjectResponse response = new ProjectResponse();

        response.setProjectId(savedProject.getProjectId());
        response.setProjectTitle(savedProject.getProjectTitle());
        response.setProjectDescription(savedProject.getProjectDescription());
        response.setTechnologiesUsed(savedProject.getTechnologiesUsed());
        response.setProjectLink(savedProject.getProjectLink());

        return response;
    }

    @Override
    public List<ProjectResponse> getProjectsByStudent(Long studentId) {

        List<Project> projectList = projectRepository.findByStudentStudentId(studentId);

        List<ProjectResponse> responseList = new ArrayList<>();

        for (Project project : projectList) {

            ProjectResponse response = new ProjectResponse();

            response.setProjectId(project.getProjectId());
            response.setProjectTitle(project.getProjectTitle());
            response.setProjectDescription(project.getProjectDescription());
            response.setTechnologiesUsed(project.getTechnologiesUsed());
            response.setProjectLink(project.getProjectLink());

            responseList.add(response);
        }

        return responseList;
    }

    @Override
    public ProjectResponse updateProject(Integer projectId, ProjectRequest request) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project Not Found"));

        project.setProjectTitle(request.getProjectTitle());
        project.setProjectDescription(request.getProjectDescription());
        project.setTechnologiesUsed(request.getTechnologiesUsed());
        project.setProjectLink(request.getProjectLink());

        Project updatedProject = projectRepository.save(project);

        ProjectResponse response = new ProjectResponse();

        response.setProjectId(updatedProject.getProjectId());
        response.setProjectTitle(updatedProject.getProjectTitle());
        response.setProjectDescription(updatedProject.getProjectDescription());
        response.setTechnologiesUsed(updatedProject.getTechnologiesUsed());
        response.setProjectLink(updatedProject.getProjectLink());

        return response;
    }

    @Override
    public void deleteProject(Integer projectId) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Project Not Found"));

        projectRepository.delete(project);
    }
}