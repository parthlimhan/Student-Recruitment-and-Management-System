
package com.placementcrm.backend.service.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.placementcrm.backend.entity.Admin;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.AdminRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.AdminStudentService;
import com.placementcrm.backend.service.NotificationService;

@Service
public class AdminStudentServiceImpl implements AdminStudentService {

    private static final Logger logger =
            LoggerFactory.getLogger(AdminStudentServiceImpl.class);

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private NotificationService notificationService;

    // Get all students waiting for approval.
    @Override
    @Transactional(readOnly = true)
    public List<Student> getPendingStudents() {

        List<Student> pendingStudents =
                studentRepository.findByApprovalStatus("PENDING");

        logger.info("Pending students found: {}", pendingStudents.size());

        for (Student student : pendingStudents) {
            logger.info(
                    "Pending student ID: {}, Email: {}, Status: {}",
                    student.getStudentId(),
                    student.getEmail(),
                    student.getApprovalStatus()
            );
        }

        return pendingStudents;
    }

    // Approve a pending student.
    @Override
    @Transactional
    public Student approveStudent(Long studentId, Long adminId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Student not found with ID: " + studentId
                        ));

        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Admin not found with ID: " + adminId
                        ));

        if (!"PENDING".equalsIgnoreCase(student.getApprovalStatus())) {
            throw new RuntimeException(
                    "Student is not pending for approval."
            );
        }

        student.setApprovalStatus("APPROVED");
        student.setApprovalDate(LocalDateTime.now());
        student.setRejectionRemarks(null);
        student.setApprovedBy(admin);

        Student savedStudent = studentRepository.save(student);

        notificationService.createNotification(
                savedStudent.getStudentId(),
                "Congratulations! Your student registration has been approved."
        );

        logger.info("Student ID {} approved by admin ID {}",
                studentId, adminId);

        return savedStudent;
    }

    // Reject a pending student with a reason.
    @Override
    @Transactional
    public Student rejectStudent(
            Long studentId,
            Long adminId,
            String rejectionRemarks) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Student not found with ID: " + studentId
                        ));

        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Admin not found with ID: " + adminId
                        ));

        if (!"PENDING".equalsIgnoreCase(student.getApprovalStatus())) {
            throw new RuntimeException(
                    "Student is not pending for approval."
            );
        }

        if (rejectionRemarks == null
                || rejectionRemarks.trim().isEmpty()) {
            throw new RuntimeException(
                    "Rejection remarks are required."
            );
        }

        String remarks = rejectionRemarks.trim();

        student.setApprovalStatus("REJECTED");
        student.setApprovalDate(LocalDateTime.now());
        student.setRejectionRemarks(remarks);
        student.setApprovedBy(admin);

        Student savedStudent = studentRepository.save(student);

        notificationService.createNotification(
                savedStudent.getStudentId(),
                "Your student registration has been rejected. Reason: "
                        + remarks
        );

        logger.info("Student ID {} rejected by admin ID {}",
                studentId, adminId);

        return savedStudent;
    }
}
