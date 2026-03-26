package com.school.grade.controller;

import com.school.grade.model.Grade;
import com.school.grade.service.GradeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/grades")
@RequiredArgsConstructor
public class GradeController {

    private final GradeService gradeService;

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Grade>> getByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(gradeService.findByStudent(studentId));
    }

    @GetMapping("/student/{studentId}/period/{period}")
    public ResponseEntity<List<Grade>> getByStudentAndPeriod(@PathVariable Long studentId,
                                                              @PathVariable String period) {
        return ResponseEntity.ok(gradeService.findByStudentAndPeriod(studentId, period));
    }

    @GetMapping("/student/{studentId}/average")
    public ResponseEntity<Double> getAverage(@PathVariable Long studentId) {
        return ResponseEntity.ok(gradeService.getAverage(studentId));
    }

    @PostMapping
    public ResponseEntity<Grade> create(@RequestBody Grade grade) {
        return ResponseEntity.status(HttpStatus.CREATED).body(gradeService.save(grade));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Grade> update(@PathVariable Long id, @RequestBody Grade grade) {
        return ResponseEntity.ok(gradeService.update(id, grade));
    }
}
