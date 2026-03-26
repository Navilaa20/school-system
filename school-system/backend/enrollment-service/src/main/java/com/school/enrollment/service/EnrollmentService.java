package com.school.enrollment.service;

import com.school.enrollment.model.Enrollment;
import com.school.enrollment.repository.EnrollmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;

    public List<Enrollment> findByStudent(Long studentId) {
        return enrollmentRepository.findByStudentId(studentId);
    }

    public List<Enrollment> findByStudentAndPeriod(Long studentId, String period) {
        return enrollmentRepository.findByStudentIdAndPeriod(studentId, period);
    }

    public Enrollment enroll(Enrollment enrollment) {
        enrollment.setEnrollmentDate(LocalDate.now());
        enrollment.setStatus(Enrollment.Status.ACTIVE);
        return enrollmentRepository.save(enrollment);
    }

    public Enrollment drop(Long id) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Inscripción no encontrada"));
        enrollment.setStatus(Enrollment.Status.DROPPED);
        return enrollmentRepository.save(enrollment);
    }
}
