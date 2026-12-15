
package com.placementcrm.backend.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.placementcrm.backend.dto.StudentLoginRequest;
import com.placementcrm.backend.dto.StudentLoginResponse;
import com.placementcrm.backend.dto.StudentRegistrationRequest;
import com.placementcrm.backend.dto.StudentUpdateRequest;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.exception.EmailAlreadyExistsException;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.ProfileCompletionService;
import com.placementcrm.backend.service.StudentService;

@Service
@Transactional
public class StudentServiceImpl implements StudentService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Autowired
    private ProfileCompletionService profileCompletionService;

    // =========================================================
    // REGISTER STUDENT
    // =========================================================

    @Override
    public Student registerStudent(
            StudentRegistrationRequest request) {

        if (studentRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException(
                    "Email already registered.");
        }

        Student student = new Student();

        student.setRegistrationNumber(
                request.getRegistrationNumber());

        student.setFirstName(request.getFirstName());
        student.setLastName(request.getLastName());
        student.setDateOfBirth(request.getDateOfBirth());
        student.setEmail(request.getEmail());

        // Encrypt the password before saving
        student.setPassword(
                passwordEncoder.encode(request.getPassword()));

        student.setContactNumber(request.getContactNumber());
        student.setCurrentLocation(request.getCurrentLocation());
        student.setExperienceYears(request.getExperienceYears());
        student.setTechnicalSkills(request.getTechnicalSkills());
        student.setSoftSkills(request.getSoftSkills());
        student.setHobbies(request.getHobbies());
        student.setInterests(request.getInterests());

        student.setPreferredJobRole(
                request.getPreferredJobRole());

        student.setPreferredJobLocation(
                request.getPreferredJobLocation());

        // New accounts require admin approval
        student.setApprovalStatus("PENDING");
        student.setAccountStatus("ACTIVE");
        student.setProfilePercentage(0);

        return studentRepository.save(student);
    }

    // =========================================================
    // STUDENT LOGIN
    // =========================================================

    @Override
    @Transactional(readOnly = true)
    public StudentLoginResponse login(
            StudentLoginRequest request) {

        Student student = studentRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Invalid Email"));

        boolean matched = passwordEncoder.matches(
                request.getPassword(),
                student.getPassword());

        if (!matched) {
            throw new RuntimeException("Invalid Password");
        }

        return new StudentLoginResponse(
                "Login Successful",
                "",
                student.getStudentId(),
                student.getEmail(),
                student.getFirstName());
    }

    // =========================================================
    // GET ONE STUDENT
    // =========================================================

    @Override
    @Transactional(readOnly = true)
    public Student getStudentById(Long studentId) {

        return studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student Not Found"));
    }

    // =========================================================
    // UPDATE STUDENT PROFILE
    // =========================================================

    @Override
    public Student updateStudent(
            Long studentId,
            StudentUpdateRequest request) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student Not Found"));

        student.setContactNumber(request.getContactNumber());
        student.setCurrentLocation(request.getCurrentLocation());
        student.setExperienceYears(request.getExperienceYears());
        student.setTechnicalSkills(request.getTechnicalSkills());
        student.setSoftSkills(request.getSoftSkills());
        student.setHobbies(request.getHobbies());
        student.setInterests(request.getInterests());

        student.setPreferredJobRole(
                request.getPreferredJobRole());

        student.setPreferredJobLocation(
                request.getPreferredJobLocation());

        Integer profilePercentage =
                profileCompletionService
                        .calculateProfileCompletion(studentId);

        student.setProfilePercentage(profilePercentage);

        return studentRepository.save(student);
    }

    // =========================================================
    // GET ALL STUDENTS
    // =========================================================

    @Override
    @Transactional(readOnly = true)
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // =========================================================
    // APPROVE STUDENT ACCOUNT
    // =========================================================

    @Override
    public Student approveStudent(Long studentId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student Not Found"));

        if ("REJECTED".equals(student.getApprovalStatus())) {
            throw new RuntimeException(
                    "This student account was rejected. "
                    + "Review the rejection before approving again.");
        }

        student.setApprovalStatus("APPROVED");

        return studentRepository.save(student);
    }

    // =========================================================
    // REJECT STUDENT ACCOUNT
    // =========================================================

    @Override
    public Student rejectStudent(Long studentId) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student Not Found"));

        student.setApprovalStatus("REJECTED");

        return studentRepository.save(student);
    }
}
