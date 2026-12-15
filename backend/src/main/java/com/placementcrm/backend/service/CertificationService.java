package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.dto.CertificationRequest;
import com.placementcrm.backend.dto.CertificationResponse;

public interface CertificationService {

    CertificationResponse addCertification(
            Long studentId,
            CertificationRequest request);

    List<CertificationResponse> getCertificationsByStudent(
            Long studentId);

    CertificationResponse updateCertification(
            Integer certificationId,
            CertificationRequest request);

    void deleteCertification(Integer certificationId);
}