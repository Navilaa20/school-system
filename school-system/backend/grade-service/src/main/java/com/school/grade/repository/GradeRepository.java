package com.school.grade.repository;

import com.school.grade.model.Grade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface GradeRepository extends JpaRepository<Grade, Long> {
    List<Grade> findByStudentId(Long studentId);
    List<Grade> findByStudentIdAndPeriod(Long studentId, String period);

    @Query("SELECT AVG(g.finalGrade) FROM Grade g WHERE g.studentId = :studentId")
    Double getAverageByStudent(Long studentId);
}
