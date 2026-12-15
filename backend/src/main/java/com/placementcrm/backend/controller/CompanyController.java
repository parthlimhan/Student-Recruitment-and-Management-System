package com.placementcrm.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.placementcrm.backend.entity.Company;
import com.placementcrm.backend.service.CompanyService;

@RestController
@RequestMapping("/companies")
@CrossOrigin(origins = "http://localhost:5173")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    @GetMapping
    public List<Company> getAllCompanies() {
        return companyService.getAllCompanies();
    }

    @GetMapping("/active")
    public List<Company> getActiveCompanies() {
        return companyService.getActiveCompanies();
    }

    @GetMapping("/{companyId}")
    public Company getCompanyById(@PathVariable Long companyId) {
        return companyService.getCompanyById(companyId);
    }

    @PostMapping
    public Company createCompany(@RequestBody Company company) {
        return companyService.createCompany(company);
    }

    @PutMapping("/{companyId}")
    public Company updateCompany(
            @PathVariable Long companyId,
            @RequestBody Company company) {
        return companyService.updateCompany(companyId, company);
    }

    @PutMapping("/{companyId}/status")
    public Company updateStatus(
            @PathVariable Long companyId,
            @RequestParam String status) {
        return companyService.updateStatus(companyId, status);
    }
}