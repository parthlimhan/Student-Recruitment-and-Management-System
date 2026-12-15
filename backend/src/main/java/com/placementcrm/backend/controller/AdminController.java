package com.placementcrm.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.placementcrm.backend.dto.AdminLoginRequest;
import com.placementcrm.backend.dto.AdminLoginResponse;
import com.placementcrm.backend.service.AdminService;

@RestController
@RequestMapping("/admins")
public class AdminController {

    @Autowired
    private AdminService adminService;

    // =========================================================
    // ADMIN LOGIN
    // =========================================================

    @PostMapping("/login")
    public AdminLoginResponse login(
            @RequestBody AdminLoginRequest request) {

        return adminService.login(request);
    }
}