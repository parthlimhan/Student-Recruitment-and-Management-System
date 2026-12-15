package com.placementcrm.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.placementcrm.backend.entity.PlacementRegistration;

public interface PlacementRegistrationRepository
        extends JpaRepository<PlacementRegistration, Long> {

    Optional<PlacementRegistration> findFirstByStudentStudentIdOrderByPlacementRegistrationIdDesc(
            Long studentId);

    List<PlacementRegistration> findByStatus(String status);

    boolean existsByStudentStudentIdAndStatusIn(
            Long studentId, List<String> statuses);
}