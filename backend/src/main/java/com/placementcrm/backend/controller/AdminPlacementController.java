package com.placementcrm.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.placementcrm.backend.entity.PlacementRegistration;
import com.placementcrm.backend.service.AdminPlacementService;

@RestController
@RequestMapping("/admins/placements")
public class AdminPlacementController {

    @Autowired
    private AdminPlacementService adminPlacementService;

    @GetMapping("/pending")
    public List<PlacementRegistration> getPendingPlacements() {

        return adminPlacementService.getPendingPlacements();
    }

    @PutMapping("/{placementRegistrationId}/approve/{adminId}")
    public PlacementRegistration approvePlacement(
            @PathVariable Long placementRegistrationId,
            @PathVariable Long adminId) {

        return adminPlacementService.approvePlacement(
                placementRegistrationId,
                adminId);
    }

    @PutMapping("/{placementRegistrationId}/reject/{adminId}")
    public PlacementRegistration rejectPlacement(
            @PathVariable Long placementRegistrationId,
            @PathVariable Long adminId,
            @RequestParam String rejectionRemarks) {

        return adminPlacementService.rejectPlacement(
                placementRegistrationId,
                adminId,
                rejectionRemarks);
    }
}