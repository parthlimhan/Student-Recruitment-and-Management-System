package com.placementcrm.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placementcrm.backend.entity.Job;

public interface JobRepository extends JpaRepository<Job, Long> {

    List<Job> findByStatus(String status);

    boolean existsByJobCode(String jobCode);
}