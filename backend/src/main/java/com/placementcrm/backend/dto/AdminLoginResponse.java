package com.placementcrm.backend.dto;

public class AdminLoginResponse {

    private String message;
    private Long adminId;
    private String email;
    private String name;

    public AdminLoginResponse() {
    }

    public AdminLoginResponse(
            String message,
            Long adminId,
            String email,
            String name) {

        this.message = message;
        this.adminId = adminId;
        this.email = email;
        this.name = name;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Long getAdminId() {
        return adminId;
    }

    public void setAdminId(Long adminId) {
        this.adminId = adminId;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}