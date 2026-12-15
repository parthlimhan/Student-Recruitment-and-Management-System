package com.placementcrm.backend.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.dto.AdminLoginRequest;
import com.placementcrm.backend.dto.AdminLoginResponse;
import com.placementcrm.backend.entity.Admin;
import com.placementcrm.backend.repository.AdminRepository;
import com.placementcrm.backend.service.AdminService;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    // =========================================================
    // ADMIN LOGIN
    // =========================================================


@Override
public AdminLoginResponse login(AdminLoginRequest request) {

    System.out.println("Admin login email: " + request.getEmail());

    Admin admin = adminRepository
            .findByEmail(request.getEmail().trim())
            .orElseThrow(() ->
                    new RuntimeException("Invalid Email"));

    System.out.println("Admin found: " + admin.getEmail());
    System.out.println("Stored hash length: "
            + (admin.getPassword() == null
                    ? "null"
                    : admin.getPassword().length()));

    boolean matched = passwordEncoder.matches(
            request.getPassword(),
            admin.getPassword());

    System.out.println("Password matches database hash: " + matched);

    if (!matched) {
        throw new RuntimeException("Invalid Password");
    }

    return new AdminLoginResponse(
            "Admin Login Successful",
            admin.getAdminId(),
            admin.getEmail(),
            admin.getName());
}

}