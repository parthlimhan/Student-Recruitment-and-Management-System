package com.placementcrm.backend.service.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.dto.CertificationRequest;
import com.placementcrm.backend.dto.CertificationResponse;
import com.placementcrm.backend.entity.Certification;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.CertificationRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.CertificationService;

@Service
public class CertificationServiceImpl implements CertificationService {

    @Autowired
    private CertificationRepository certificationRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public CertificationResponse addCertification(
            Long studentId,
            CertificationRequest request) {

        System.out.println("========== ADD CERTIFICATION ==========");
        System.out.println("Student ID: " + studentId);
        System.out.println("Certification Name: "
                + request.getCertificationName());
        System.out.println("Issuing Organization: "
                + request.getIssuingOrganization());
        System.out.println("Issue Year: "
                + request.getIssueYear());
        System.out.println("Credential ID: "
                + request.getCredentialId());
        System.out.println("Credential URL: "
                + request.getCredentialUrl());

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() ->
                        new RuntimeException("Student Not Found"));

        Certification certification = new Certification();

        certification.setCertificationName(
                request.getCertificationName());

        certification.setIssuingOrganization(
                request.getIssuingOrganization());

        certification.setIssueYear(
                request.getIssueYear());

        certification.setCredentialId(
                request.getCredentialId());

        certification.setCredentialUrl(
                request.getCredentialUrl());

        certification.setStudent(student);

        System.out.println("Saving certification...");

        Certification savedCertification =
                certificationRepository.save(certification);

        System.out.println("Saved Certification ID: "
                + savedCertification.getCertificationId());

        System.out.println("========================================");

        return convertToResponse(savedCertification);
    }
    
    @Override
    public List<CertificationResponse> getCertificationsByStudent(
            Long studentId) {

        List<Certification> certificationList =
                certificationRepository.findByStudentStudentId(studentId);

        List<CertificationResponse> responseList =
                new ArrayList<>();

        for (Certification certification : certificationList) {

            CertificationResponse response =
                    convertToResponse(certification);

            responseList.add(response);
        }

        return responseList;
    }

    @Override
    public CertificationResponse updateCertification(
            Integer certificationId,
            CertificationRequest request) {

        Certification certification =
                certificationRepository.findById(certificationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Certification Not Found"));

        certification.setCertificationName(
                request.getCertificationName());

        certification.setIssuingOrganization(
                request.getIssuingOrganization());

        certification.setIssueYear(
                request.getIssueYear());

        certification.setCredentialId(
                request.getCredentialId());

        certification.setCredentialUrl(
                request.getCredentialUrl());

        Certification updatedCertification =
                certificationRepository.save(certification);

        return convertToResponse(updatedCertification);
    }

    @Override
    public void deleteCertification(Integer certificationId) {

        Certification certification =
                certificationRepository.findById(certificationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Certification Not Found"));

        certificationRepository.delete(certification);
    }

    private CertificationResponse convertToResponse(
            Certification certification) {

        CertificationResponse response =
                new CertificationResponse();

        response.setCertificationId(
                certification.getCertificationId());

        response.setCertificationName(
                certification.getCertificationName());

        response.setIssuingOrganization(
                certification.getIssuingOrganization());

        response.setIssueYear(
                certification.getIssueYear());

        response.setCredentialId(
                certification.getCredentialId());

        response.setCredentialUrl(
                certification.getCredentialUrl());

        return response;
    }
}