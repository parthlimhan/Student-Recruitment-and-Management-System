package com.placementcrm.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.placementcrm.backend.dto.CertificationRequest;
import com.placementcrm.backend.dto.CertificationResponse;
import com.placementcrm.backend.service.CertificationService;

@RestController
public class CertificationController {

    @Autowired
    private CertificationService certificationService;

    @PostMapping("/students/{studentId}/certifications")
    public CertificationResponse addCertification(
            @PathVariable Long studentId,
            @RequestBody CertificationRequest request) {

        return certificationService.addCertification(
                studentId,
                request);
    }

    @GetMapping("/students/{studentId}/certifications")
    public List<CertificationResponse> getCertificationsByStudent(
            @PathVariable Long studentId) {

        return certificationService.getCertificationsByStudent(
                studentId);
    }

    @PutMapping("/certifications/{certificationId}")
    public CertificationResponse updateCertification(
            @PathVariable Integer certificationId,
            @RequestBody CertificationRequest request) {

        return certificationService.updateCertification(
                certificationId,
                request);
    }

    @DeleteMapping("/certifications/{certificationId}")
    public String deleteCertification(
            @PathVariable Integer certificationId) {

        certificationService.deleteCertification(
                certificationId);

        return "Certification Deleted Successfully";
    }
}