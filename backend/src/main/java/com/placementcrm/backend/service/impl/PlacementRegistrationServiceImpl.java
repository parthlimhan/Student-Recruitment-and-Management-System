
package com.placementcrm.backend.service.impl;

import java.time.LocalDateTime;
import java.util.Arrays;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.entity.PlacementRegistration;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.PlacementRegistrationRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.PlacementRegistrationService;

@Service
public class PlacementRegistrationServiceImpl
        implements PlacementRegistrationService {

    @Autowired
    private PlacementRegistrationRepository placementRegistrationRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public PlacementRegistration registerForPlacement(Long studentId) {

        // 1. Find the student
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                    new RuntimeException("Student Not Found"));

        // 2. Check whether the student has a pending or approved
        // placement registration.
        // A rejected registration will not block a new registration.
        boolean alreadyRegistered =
                placementRegistrationRepository
                    .existsByStudentStudentIdAndStatusIn(
                        studentId,
                        Arrays.asList("PENDING", "APPROVED")
                    );

        if (alreadyRegistered) {
            throw new RuntimeException(
                "Student already has a pending or approved placement registration"
            );
        }

        // 3. Student registration must be approved by an admin
        if (!"APPROVED".equals(student.getApprovalStatus())) {
            throw new RuntimeException(
                "Student registration is not approved by admin"
            );
        }

        // 4. Student profile must be 100% complete
        if (student.getProfilePercentage() == null
                || student.getProfilePercentage() < 100) {

            throw new RuntimeException(
                "Profile is incomplete. Please complete your profile before registering for placement"
            );
        }

        // 5. Create a new placement registration
        PlacementRegistration registration =
                new PlacementRegistration();

        registration.setStudent(student);
        registration.setStatus("PENDING");
        registration.setRegistrationDate(LocalDateTime.now());
        registration.setApprovalDate(null);
        registration.setApprovedBy(null);
        registration.setRejectionRemarks(null);

        // 6. Save and return the new registration
        return placementRegistrationRepository.save(registration);
    }
}