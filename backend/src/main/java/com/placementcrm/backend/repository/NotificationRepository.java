package com.placementcrm.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.placementcrm.backend.entity.Notification;

@Repository
public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    List<Notification> findByStudentStudentIdOrderByCreatedAtDesc(Long studentId);

    List<Notification> findByStudentStudentIdAndIsReadFalseOrderByCreatedAtDesc(
            Long studentId);
}