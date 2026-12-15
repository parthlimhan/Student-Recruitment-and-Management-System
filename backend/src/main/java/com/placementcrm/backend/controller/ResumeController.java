package com.placementcrm.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.placementcrm.backend.entity.Resume;
import com.placementcrm.backend.service.ResumeService;

@RestController
@RequestMapping("/student")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

    @PostMapping(value = "/resume", consumes = "multipart/form-data")
    public ResponseEntity<Resume> uploadResume(
            @RequestParam("studentId") Long studentId,
            @RequestParam("resume") MultipartFile file) {

        Resume resume =
                resumeService.uploadOrReplaceResume(
                        studentId,
                        file);

        return ResponseEntity.ok(resume);
    }
}