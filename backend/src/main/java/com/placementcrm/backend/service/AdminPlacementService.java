package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.entity.PlacementRegistration;

public interface AdminPlacementService {

    List<PlacementRegistration> getPendingPlacements();

    PlacementRegistration approvePlacement(
            Long placementRegistrationId,
            Long adminId);

    PlacementRegistration rejectPlacement(
            Long placementRegistrationId,
            Long adminId,
            String rejectionRemarks);
}