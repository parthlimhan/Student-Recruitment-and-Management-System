
package com.placementcrm.backend.service.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.entity.Admin;
import com.placementcrm.backend.entity.PlacementRegistration;
import com.placementcrm.backend.repository.AdminRepository;
import com.placementcrm.backend.repository.PlacementRegistrationRepository;
import com.placementcrm.backend.service.AdminPlacementService;
import com.placementcrm.backend.service.NotificationService;

@Service
public class AdminPlacementServiceImpl implements AdminPlacementService {

    @Autowired
    private PlacementRegistrationRepository placementRegistrationRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private NotificationService notificationService;

    @Override
    public List<PlacementRegistration> getPendingPlacements() {

        return placementRegistrationRepository
                .findByStatus("PENDING");
    }

    @Override
    public PlacementRegistration approvePlacement(
            Long placementRegistrationId,
            Long adminId) {

        PlacementRegistration registration =
                placementRegistrationRepository
                        .findById(placementRegistrationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Placement Registration Not Found"));

        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() ->
                        new RuntimeException("Admin Not Found"));

        if (!"PENDING".equals(registration.getStatus())) {
            throw new RuntimeException(
                    "Placement registration is not pending");
        }

        registration.setStatus("APPROVED");
        registration.setApprovalDate(LocalDateTime.now());
        registration.setApprovedBy(admin);
        registration.setRejectionRemarks(null);

        PlacementRegistration savedRegistration =
                placementRegistrationRepository.save(registration);

        notificationService.createNotification(
                savedRegistration.getStudent().getStudentId(),
                "Your placement registration has been approved."
        );

        return savedRegistration;
    }

    @Override
    public PlacementRegistration rejectPlacement(
            Long placementRegistrationId,
            Long adminId,
            String rejectionRemarks) {

        PlacementRegistration registration =
                placementRegistrationRepository
                        .findById(placementRegistrationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Placement Registration Not Found"));

        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() ->
                        new RuntimeException("Admin Not Found"));

        if (!"PENDING".equals(registration.getStatus())) {
            throw new RuntimeException(
                    "Placement registration is not pending");
        }

        if (rejectionRemarks == null
                || rejectionRemarks.trim().isEmpty()) {

            throw new RuntimeException(
                    "Rejection remarks are required");
        }

        registration.setStatus("REJECTED");
        registration.setApprovalDate(LocalDateTime.now());
        registration.setApprovedBy(admin);
        registration.setRejectionRemarks(rejectionRemarks);

        PlacementRegistration savedRegistration =
                placementRegistrationRepository.save(registration);

        notificationService.createNotification(
                savedRegistration.getStudent().getStudentId(),
                "Your placement registration has been rejected. Reason: "
                        + rejectionRemarks
        );

        return savedRegistration;
    }
}
