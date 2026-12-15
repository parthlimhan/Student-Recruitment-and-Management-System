package com.placementcrm.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.placementcrm.backend.entity.Education;

@Repository
public interface EducationRepository
        extends JpaRepository<Education, Integer> {

    List<Education> findByStudentStudentId(Long studentId);
}