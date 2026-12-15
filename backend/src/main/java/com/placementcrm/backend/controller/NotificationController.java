
package com.placementcrm.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.placementcrm.backend.dto.NotificationResponse;
import com.placementcrm.backend.service.NotificationService;

@RestController
@RequestMapping("/students/{studentId}/notifications")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @GetMapping
    public List<NotificationResponse> getStudentNotifications(
            @PathVariable Long studentId) {

        return notificationService
                .getStudentNotifications(studentId)
                .stream()
                .map(NotificationResponse::new)
                .toList();
    }

    @GetMapping("/unread")
    public List<NotificationResponse> getUnreadNotifications(
            @PathVariable Long studentId) {

        return notificationService
                .getUnreadNotifications(studentId)
                .stream()
                .map(NotificationResponse::new)
                .toList();
    }

    @PutMapping("/{notificationId}/read")
    public NotificationResponse markAsRead(
            @PathVariable Long studentId,
            @PathVariable Long notificationId) {

        return new NotificationResponse(
                notificationService.markAsRead(
                        notificationId, studentId));
    }
}
