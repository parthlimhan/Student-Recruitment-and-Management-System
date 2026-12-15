package com.placementcrm.backend.service;

import org.springframework.web.multipart.MultipartFile;

import com.placementcrm.backend.entity.Resume;

public interface ResumeService {

    Resume uploadOrReplaceResume(Long studentId, MultipartFile file);
}