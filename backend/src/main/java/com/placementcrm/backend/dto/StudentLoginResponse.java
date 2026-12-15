package com.placementcrm.backend.dto;

public class StudentLoginResponse {

    private String message;
    private String token;
    private Long studentId;
    private String email;
    private String firstName;

    public StudentLoginResponse() {
    }

    public StudentLoginResponse(
            String message,
            String token,
            Long studentId,
            String email,
            String firstName) {

        this.message = message;
        this.token = token;
        this.studentId = studentId;
        this.email = email;
        this.firstName = firstName;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }
}