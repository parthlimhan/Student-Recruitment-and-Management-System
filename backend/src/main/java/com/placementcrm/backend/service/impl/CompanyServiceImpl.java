package com.placementcrm.backend.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.placementcrm.backend.entity.Company;
import com.placementcrm.backend.repository.CompanyRepository;
import com.placementcrm.backend.service.CompanyService;

@Service
@Transactional
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;

    public CompanyServiceImpl(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Company> getAllCompanies() {
        return companyRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public List<Company> getActiveCompanies() {
        return companyRepository.findAll()
                .stream()
                .filter(company -> "ACTIVE".equalsIgnoreCase(company.getStatus()))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public Company getCompanyById(Long companyId) {
        return companyRepository.findById(companyId)
                .orElseThrow(() ->
                        new RuntimeException("Company not found: " + companyId));
    }

    @Override
    public Company createCompany(Company company) {

        if (company.getCompanyName() == null
                || company.getCompanyName().isBlank()) {
            throw new RuntimeException("Company name is required");
        }

        company.setCompanyName(company.getCompanyName().trim());

        if (companyRepository.existsByCompanyNameIgnoreCase(
                company.getCompanyName())) {
            throw new RuntimeException("Company already exists");
        }

        if (company.getStatus() == null || company.getStatus().isBlank()) {
            company.setStatus("ACTIVE");
        }

        return companyRepository.save(company);
    }

    @Override
    public Company updateCompany(Long companyId, Company updated) {

        Company existing = getCompanyById(companyId);

        if (updated.getCompanyName() == null
                || updated.getCompanyName().isBlank()) {
            throw new RuntimeException("Company name is required");
        }

        String newName = updated.getCompanyName().trim();

        if (!existing.getCompanyName().equalsIgnoreCase(newName)
                && companyRepository.existsByCompanyNameIgnoreCase(newName)) {
            throw new RuntimeException(
                    "Another company already uses this name");
        }

        updated.setCompanyId(companyId);
        updated.setCompanyName(newName);
        updated.setCreatedAt(existing.getCreatedAt());

        return companyRepository.save(updated);
    }

    @Override
    public Company updateStatus(Long companyId, String status) {

        if (!"ACTIVE".equalsIgnoreCase(status)
                && !"INACTIVE".equalsIgnoreCase(status)) {
            throw new RuntimeException(
                    "Status must be ACTIVE or INACTIVE");
        }

        Company company = getCompanyById(companyId);
        company.setStatus(status.toUpperCase());

        return companyRepository.save(company);
    }
}