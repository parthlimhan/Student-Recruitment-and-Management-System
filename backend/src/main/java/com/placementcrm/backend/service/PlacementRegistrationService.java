package com.placementcrm.backend.service;

import com.placementcrm.backend.entity.PlacementRegistration;

public interface PlacementRegistrationService {

    PlacementRegistration registerForPlacement(Long studentId);
}