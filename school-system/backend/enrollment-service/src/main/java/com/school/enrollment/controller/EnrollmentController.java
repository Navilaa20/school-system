package com.school.enrollment.controller;

import com.school.enrollment.model.Enrollment;
import com.school.enrollment.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Enrollment>> getByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(enrollmentService.findByStudent(studentId));
    }

    @GetMapping("/student/{studentId}/period/{period}")
    public ResponseEntity<List<Enrollment>> getByStudentAndPeriod(@PathVariable Long studentId,
                                                                   @PathVariable String period) {
        return ResponseEntity.ok(enrollmentService.findByStudentAndPeriod(studentId, period));
    }

    @PostMapping
    public ResponseEntity<Enrollment> enroll(@RequestBody Enrollment enrollment) {
        return ResponseEntity.status(HttpStatus.CREATED).body(enrollmentService.enroll(enrollment));
    }

    @PatchMapping("/{id}/drop")
    public ResponseEntity<Enrollment> drop(@PathVariable Long id) {
        return ResponseEntity.ok(enrollmentService.drop(id));
    }
}
