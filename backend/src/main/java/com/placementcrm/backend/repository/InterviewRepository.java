
package com.placementcrm.backend.repository;

import com.placementcrm.backend.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findByJobApplication_ApplicationId(Long applicationId);
}
