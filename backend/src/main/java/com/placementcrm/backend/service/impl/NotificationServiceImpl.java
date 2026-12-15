package com.placementcrm.backend.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.placementcrm.backend.entity.Notification;
import com.placementcrm.backend.entity.Student;
import com.placementcrm.backend.repository.NotificationRepository;
import com.placementcrm.backend.repository.StudentRepository;
import com.placementcrm.backend.service.NotificationService;

@Service
public class NotificationServiceImpl implements NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Override
    public Notification createNotification(Long studentId, String message) {

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student Not Found"));

        Notification notification = new Notification();
        notification.setStudent(student);
        notification.setMessage(message);
        notification.setRead(false);

        return notificationRepository.save(notification);
    }

    @Override
    public List<Notification> getStudentNotifications(Long studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new RuntimeException("Student Not Found");
        }

        return notificationRepository
                .findByStudentStudentIdOrderByCreatedAtDesc(studentId);
    }

    @Override
    public List<Notification> getUnreadNotifications(Long studentId) {

        if (!studentRepository.existsById(studentId)) {
            throw new RuntimeException("Student Not Found");
        }

        return notificationRepository
                .findByStudentStudentIdAndIsReadFalseOrderByCreatedAtDesc(
                        studentId);
    }

    @Override
    public Notification markAsRead(Long notificationId, Long studentId) {

        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() ->
                        new RuntimeException("Notification Not Found"));

        if (!notification.getStudent().getStudentId().equals(studentId)) {
            throw new RuntimeException(
                    "You cannot mark another student's notification as read");
        }

        notification.setRead(true);

        return notificationRepository.save(notification);
    }
}