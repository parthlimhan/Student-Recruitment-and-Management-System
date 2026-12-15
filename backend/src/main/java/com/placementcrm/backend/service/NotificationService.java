package com.placementcrm.backend.service;

import java.util.List;

import com.placementcrm.backend.entity.Notification;

public interface NotificationService {

    Notification createNotification(Long studentId, String message);

    List<Notification> getStudentNotifications(Long studentId);

    List<Notification> getUnreadNotifications(Long studentId);

    Notification markAsRead(Long notificationId, Long studentId);
}