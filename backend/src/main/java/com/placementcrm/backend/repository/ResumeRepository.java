package com.placementcrm.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.placementcrm.backend.entity.Resume;

@Repository
public interface ResumeRepository extends JpaRepository<Resume, Integer> {

    Optional<Resume> findByStudentStudentId(Long studentId);
}