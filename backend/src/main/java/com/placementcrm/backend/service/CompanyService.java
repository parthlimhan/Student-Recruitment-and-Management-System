package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.entity.Company;

public interface CompanyService {

    List<Company> getAllCompanies();

    List<Company> getActiveCompanies();

    Company getCompanyById(Long companyId);

    Company createCompany(Company company);

    Company updateCompany(Long companyId, Company company);

    Company updateStatus(Long companyId, String status);
}