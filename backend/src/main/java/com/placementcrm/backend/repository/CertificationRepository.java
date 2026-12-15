package com.placementcrm.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.placementcrm.backend.entity.Certification;

@Repository
public interface CertificationRepository
        extends JpaRepository<Certification, Integer> {

    List<Certification> findByStudentStudentId(Long studentId);
}