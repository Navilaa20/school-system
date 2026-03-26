package com.school.grade.service;

import com.school.grade.model.Grade;
import com.school.grade.repository.GradeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GradeService {

    private final GradeRepository gradeRepository;

    public List<Grade> findByStudent(Long studentId) {
        return gradeRepository.findByStudentId(studentId);
    }

    public List<Grade> findByStudentAndPeriod(Long studentId, String period) {
        return gradeRepository.findByStudentIdAndPeriod(studentId, period);
    }

    public Double getAverage(Long studentId) {
        return gradeRepository.getAverageByStudent(studentId);
    }

    public Grade save(Grade grade) {
        return gradeRepository.save(grade);
    }

    public Grade update(Long id, Grade updated) {
        Grade existing = gradeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Calificación no encontrada"));
        existing.setFirstPartial(updated.getFirstPartial());
        existing.setSecondPartial(updated.getSecondPartial());
        existing.setThirdPartial(updated.getThirdPartial());
        return gradeRepository.save(existing);
    }
}
