package com.placementcrm.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.placementcrm.backend.entity.Experience;

@Repository
public interface ExperienceRepository
        extends JpaRepository<Experience, Integer> {

    List<Experience> findByStudentStudentId(Long studentId);
}