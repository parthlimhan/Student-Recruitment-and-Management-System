
package com.placementcrm.backend.controller;

import com.placementcrm.backend.dto.StudentApprovalResponse;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.service.AdminStudentService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/admins/students")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminStudentController {

    @Autowired
    private AdminStudentService adminStudentService;

    @GetMapping("/pending")
    public List<StudentApprovalResponse> getPendingStudents() {

        List<Student> students =
                adminStudentService.getPendingStudents();

        return students.stream()
                .map(StudentApprovalResponse::new)
                .collect(Collectors.toList());
    }

    @PutMapping("/{studentId}/approve/{adminId}")
    public Student approveStudent(
            @PathVariable Long studentId,
            @PathVariable Long adminId) {

        return adminStudentService.approveStudent(studentId, adminId);
    }

    @PutMapping("/{studentId}/reject/{adminId}")
    public Student rejectStudent(
            @PathVariable Long studentId,
            @PathVariable Long adminId,
            @RequestParam String rejectionRemarks) {

        return adminStudentService.rejectStudent(
                studentId, adminId, rejectionRemarks);
    }
}
