package com.placementcrm.backend.service;

import com.placementcrm.backend.dto.AdminLoginRequest;
import com.placementcrm.backend.dto.AdminLoginResponse;

public interface AdminService {

    AdminLoginResponse login(AdminLoginRequest request);
}