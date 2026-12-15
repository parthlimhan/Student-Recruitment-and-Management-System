
package com.placementcrm.backend.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.placementcrm.backend.dto.StudentLoginRequest;
import com.placementcrm.backend.dto.StudentLoginResponse;
import com.placementcrm.backend.dto.StudentProfileResponse;
import com.placementcrm.backend.dto.StudentRegistrationRequest;
import com.placementcrm.backend.dto.StudentUpdateRequest;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.service.StudentService;

@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    // =========================================================
    // REGISTER STUDENT
    // POST /students/register
    // =========================================================

    @PostMapping("/register")
    public ResponseEntity<Student> registerStudent(
            @Valid @RequestBody StudentRegistrationRequest request) {

        Student student = studentService.registerStudent(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(student);
    }

    // =========================================================
    // LOGIN STUDENT
    // POST /students/login
    // =========================================================

    @PostMapping("/login")
    public ResponseEntity<StudentLoginResponse> login(
            @Valid @RequestBody StudentLoginRequest request) {

        StudentLoginResponse response =
                studentService.login(request);

        return ResponseEntity.ok(response);
    }

    // =========================================================
    // GET ALL STUDENTS
    // GET /students
    // =========================================================

    @GetMapping
    public ResponseEntity<List<StudentProfileResponse>> getAllStudents() {

        List<StudentProfileResponse> students =
                studentService.getAllStudents()
                        .stream()
                        .map(this::convertToProfileResponse)
                        .collect(Collectors.toList());

        return ResponseEntity.ok(students);
    }

    // =========================================================
    // GET STUDENT PROFILE
    // GET /students/{studentId}
    // =========================================================

    @GetMapping("/{studentId:\\d+}")
    public ResponseEntity<StudentProfileResponse> getStudentById(
            @PathVariable Long studentId) {

        Student student =
                studentService.getStudentById(studentId);

        return ResponseEntity.ok(
                convertToProfileResponse(student));
    }

    // =========================================================
    // UPDATE STUDENT PROFILE
    // PUT /students/{studentId}
    // =========================================================

    @PutMapping("/{studentId:\\d+}")
    public ResponseEntity<StudentProfileResponse> updateStudent(
            @PathVariable Long studentId,
            @RequestBody StudentUpdateRequest request) {

        Student student =
                studentService.updateStudent(studentId, request);

        return ResponseEntity.ok(
                convertToProfileResponse(student));
    }

    // =========================================================
    // APPROVE STUDENT ACCOUNT
    // PUT /students/{studentId}/approve
    // =========================================================

    @PutMapping("/{studentId:\\d+}/approve")
    public ResponseEntity<StudentProfileResponse> approveStudent(
            @PathVariable Long studentId) {

        Student student =
                studentService.approveStudent(studentId);

        return ResponseEntity.ok(
                convertToProfileResponse(student));
    }

    // =========================================================
    // REJECT STUDENT ACCOUNT
    // PUT /students/{studentId}/reject
    // =========================================================

    @PutMapping("/{studentId:\\d+}/reject")
    public ResponseEntity<StudentProfileResponse> rejectStudent(
            @PathVariable Long studentId) {

        Student student =
                studentService.rejectStudent(studentId);

        return ResponseEntity.ok(
                convertToProfileResponse(student));
    }

    // =========================================================
    // CONVERT STUDENT ENTITY TO SAFE PROFILE RESPONSE
    // =========================================================

    private StudentProfileResponse convertToProfileResponse(
            Student student) {

        StudentProfileResponse response =
                new StudentProfileResponse();

        response.setStudentId(student.getStudentId());

        response.setRegistrationNumber(
                student.getRegistrationNumber());

        response.setFirstName(student.getFirstName());
        response.setLastName(student.getLastName());
        response.setDateOfBirth(student.getDateOfBirth());
        response.setEmail(student.getEmail());

        response.setContactNumber(student.getContactNumber());
        response.setCurrentLocation(student.getCurrentLocation());
        response.setExperienceYears(student.getExperienceYears());

        response.setTechnicalSkills(student.getTechnicalSkills());
        response.setSoftSkills(student.getSoftSkills());
        response.setHobbies(student.getHobbies());
        response.setInterests(student.getInterests());

        response.setPreferredJobRole(
                student.getPreferredJobRole());

        response.setPreferredJobLocation(
                student.getPreferredJobLocation());

        response.setProfilePercentage(
                student.getProfilePercentage());

        response.setApprovalStatus(
                student.getApprovalStatus());

        response.setAccountStatus(
                student.getAccountStatus());

        return response;
    }
}
