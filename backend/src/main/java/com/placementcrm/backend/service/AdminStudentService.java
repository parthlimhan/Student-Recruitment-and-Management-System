package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.entity.Student;

public interface AdminStudentService {

    List<Student> getPendingStudents();

    Student approveStudent(Long studentId, Long adminId);

    Student rejectStudent(Long studentId, Long adminId, String rejectionRemarks);
}