
package com.placementcrm.backend.service.impl;

import com.placementcrm.backend.dto.InterviewResponse;
import com.placementcrm.backend.entity.Interview;
import com.placementcrm.backend.entity.JobApplication;
import com.placementcrm.backend.repository.InterviewRepository;
import com.placementcrm.backend.repository.JobApplicationRepository;
import com.placementcrm.backend.service.InterviewService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class InterviewServiceImpl implements InterviewService {

    private final InterviewRepository interviewRepository;
    private final JobApplicationRepository jobApplicationRepository;

    public InterviewServiceImpl(
            InterviewRepository interviewRepository,
            JobApplicationRepository jobApplicationRepository) {

        this.interviewRepository = interviewRepository;
        this.jobApplicationRepository = jobApplicationRepository;
    }

    // =====================================================
    // SCHEDULE INTERVIEW
    // =====================================================

    @Override
    public List<InterviewResponse> getAllInterviews() {

        return interviewRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }
    
    @Override
    public InterviewResponse scheduleInterview(
            Long applicationId, Interview interview) {

        JobApplication application = jobApplicationRepository
                .findById(applicationId)
                .orElseThrow(() ->
                        new RuntimeException("Job application not found."));

        if (!"SELECTED".equalsIgnoreCase(application.getStatus())) {
            throw new RuntimeException(
                    "Interview can only be scheduled for a selected application.");
        }

        if (interview.getInterviewDateTime() == null
                || !interview.getInterviewDateTime().isAfter(LocalDateTime.now())) {

            throw new RuntimeException(
                    "Interview date and time must be in the future.");
        }

        if (interview.getInterviewMode() == null
                || interview.getInterviewMode().isBlank()) {

            throw new RuntimeException("Interview mode is required.");
        }

        if (interview.getInterviewRound() == null
                || interview.getInterviewRound().isBlank()) {

            throw new RuntimeException("Interview round is required.");
        }

        interview.setJobApplication(application);
        interview.setStatus("SCHEDULED");

        if (interview.getAttendance() == null) {
            interview.setAttendance("PENDING");
        }

        if (interview.getInterviewResult() == null) {
            interview.setInterviewResult("PENDING");
        }

        Interview savedInterview = interviewRepository.save(interview);

        return toResponse(savedInterview);
    }

    // =====================================================
    // GET INTERVIEWS BY APPLICATION
    // =====================================================

    @Override
    @Transactional(readOnly = true)
    public List<InterviewResponse> getInterviewsByApplication(
            Long applicationId) {

        if (!jobApplicationRepository.existsById(applicationId)) {
            throw new RuntimeException("Job application not found.");
        }

        return interviewRepository
                .findByJobApplication_ApplicationId(applicationId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // =====================================================
    // UPDATE INTERVIEW STATUS
    // =====================================================

    @Override
    public InterviewResponse updateInterviewStatus(
            Long interviewId, String status) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() ->
                        new RuntimeException("Interview not found."));

        if (status == null
                || !List.of("SCHEDULED", "COMPLETED", "CANCELLED")
                        .contains(status.toUpperCase())) {

            throw new RuntimeException(
                    "Invalid status. Use SCHEDULED, COMPLETED, or CANCELLED.");
        }

        interview.setStatus(status.toUpperCase());

        Interview updatedInterview = interviewRepository.save(interview);

        return toResponse(updatedInterview);
    }
    

@Override
public InterviewResponse updateInterviewDetails(
        Long interviewId, Interview updatedDetails) {

    Interview interview = interviewRepository.findById(interviewId)
            .orElseThrow(() ->
                    new RuntimeException("Interview not found."));

    // Update interviewer name
    interview.setInterviewerName(
            updatedDetails.getInterviewerName());

    // Update attendance
    if (updatedDetails.getAttendance() != null
            && !updatedDetails.getAttendance().isBlank()) {

        String attendance = updatedDetails.getAttendance().toUpperCase();

        if (!List.of("PENDING", "PRESENT", "ABSENT")
                .contains(attendance)) {
            throw new RuntimeException(
                    "Invalid attendance. Use PENDING, PRESENT, or ABSENT.");
        }

        interview.setAttendance(attendance);
    }

    // Update feedback
    interview.setFeedback(updatedDetails.getFeedback());

    // Update interview result
    if (updatedDetails.getInterviewResult() != null
            && !updatedDetails.getInterviewResult().isBlank()) {

        String result = updatedDetails.getInterviewResult().toUpperCase();

        if (!List.of("PENDING", "SELECTED", "REJECTED", "ON_HOLD")
                .contains(result)) {
            throw new RuntimeException(
                    "Invalid interview result.");
        }

        interview.setInterviewResult(result);
    }

    Interview savedInterview = interviewRepository.save(interview);

    return toResponse(savedInterview);
}


    // =====================================================
    // CONVERT ENTITY TO RESPONSE DTO
    // =====================================================

    private InterviewResponse toResponse(Interview interview) {

        return new InterviewResponse(
                interview.getInterviewId(),
                interview.getJobApplication().getApplicationId(),
                interview.getInterviewDateTime(),
                interview.getInterviewMode(),
                interview.getMeetingLink(),
                interview.getInterviewLocation(),
                interview.getNotes(),
                interview.getStatus(),
                interview.getInterviewRound(),
                interview.getInterviewerName(),
                interview.getAttendance(),
                interview.getFeedback(),
                interview.getInterviewResult()
        );
    }
}
