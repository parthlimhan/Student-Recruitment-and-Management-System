package com.placementcrm.backend.service.impl;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.placementcrm.backend.entity.Resume;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.ResumeRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.ProfileCompletionService;
import com.placementcrm.backend.service.ResumeService;

@Service
public class ResumeServiceImpl implements ResumeService {

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ProfileCompletionService profileCompletionService;

    private final String uploadDirectory = "uploads/resumes/";

    @Override
    public Resume uploadOrReplaceResume(
            Long studentId,
            MultipartFile file) {

        // 1. Check student
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student Not Found"));

        // 2. Check file
        if (file == null || file.isEmpty()) {
            throw new RuntimeException("Resume file is required");
        }

        // 3. Validate file type
        String contentType = file.getContentType();

        if (contentType == null ||
                (!contentType.equals("application/pdf") &&
                 !contentType.equals(
                         "application/vnd.openxmlformats-officedocument.wordprocessingml.document"))) {

            throw new RuntimeException(
                    "Only PDF and DOCX resume files are allowed");
        }

        // 4. Validate file size
        long maxSize = 5 * 1024 * 1024; // 5 MB

        if (file.getSize() > maxSize) {
            throw new RuntimeException(
                    "Resume file size must not exceed 5 MB");
        }

        try {

            // 5. Create upload directory
            Path uploadPath = Paths.get(uploadDirectory);

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // 6. Generate unique file name
            String originalFileName = file.getOriginalFilename();

            String extension = "";

            if (originalFileName != null &&
                    originalFileName.contains(".")) {

                extension = originalFileName.substring(
                        originalFileName.lastIndexOf("."));
            }

            String uniqueFileName =
                    UUID.randomUUID().toString() + extension;

            Path filePath =
                    uploadPath.resolve(uniqueFileName);

            // 7. Save physical file
            Files.copy(
                    file.getInputStream(),
                    filePath,
                    StandardCopyOption.REPLACE_EXISTING);

            // 8. Check whether student already has a resume
            Resume resume =
                    resumeRepository
                            .findByStudentStudentId(studentId)
                            .orElse(null);

            // 9. If no resume exists, create one
            if (resume == null) {

                resume = new Resume();
                resume.setStudent(student);

            } else {

                // Delete old physical file
                if (resume.getFilePath() != null) {

                    Path oldFilePath =
                            Paths.get(resume.getFilePath());

                    Files.deleteIfExists(oldFilePath);
                }
            }

            // 10. Update resume information
            resume.setFileName(originalFileName);
            resume.setFilePath(filePath.toString());
            resume.setFileType(contentType);
            resume.setFileSize(file.getSize());
            resume.setUploadedAt(LocalDateTime.now());

            // 11. Save database record
            Resume savedResume =
                    resumeRepository.save(resume);

            // 12. Update profile completion percentage
            Integer profilePercentage =
                    profileCompletionService
                            .calculateProfileCompletion(studentId);

            student.setProfilePercentage(
                    profilePercentage);

            studentRepository.save(student);

            // 13. Return saved resume
            return savedResume;

        } catch (IOException e) {

            throw new RuntimeException(
                    "Failed to upload resume", e);
        }
    }
}