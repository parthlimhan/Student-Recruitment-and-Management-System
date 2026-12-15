package com.placementcrm.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placementcrm.backend.entity.Company;

public interface CompanyRepository extends JpaRepository<Company, Long> {

    boolean existsByCompanyNameIgnoreCase(String companyName);
}