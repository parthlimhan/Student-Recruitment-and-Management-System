
package com.placementcrm.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.placementcrm.backend.dto.PlacementRegistrationResponse;
import com.placementcrm.backend.entity.PlacementRegistration;
import com.placementcrm.backend.service.PlacementRegistrationService;

@RestController
@RequestMapping("/students")
public class PlacementRegistrationController {

    @Autowired
    private PlacementRegistrationService placementRegistrationService;

    @PostMapping("/{studentId}/placement/register")
    public PlacementRegistrationResponse registerForPlacement(
            @PathVariable Long studentId) {

        PlacementRegistration registration =
                placementRegistrationService
                        .registerForPlacement(studentId);

        return new PlacementRegistrationResponse(registration);
    }
}
