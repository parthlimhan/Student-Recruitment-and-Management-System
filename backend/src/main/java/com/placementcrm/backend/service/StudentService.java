
package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.dto.StudentLoginRequest;
import com.placementcrm.backend.dto.StudentLoginResponse;
import com.placementcrm.backend.dto.StudentRegistrationRequest;
import com.placementcrm.backend.dto.StudentUpdateRequest;
import com.placementcrm.backend.entity.Student;

public interface StudentService {

    // Register a new student
    Student registerStudent(StudentRegistrationRequest request);

    // Student login
    StudentLoginResponse login(StudentLoginRequest request);

    // Get one student
    Student getStudentById(Long studentId);

    // Update student profile
    Student updateStudent(
            Long studentId,
            StudentUpdateRequest request);

    // Get all students for admin management
    List<Student> getAllStudents();

    // Approve student account
    Student approveStudent(Long studentId);

    // Reject student account
    Student rejectStudent(Long studentId);
}
