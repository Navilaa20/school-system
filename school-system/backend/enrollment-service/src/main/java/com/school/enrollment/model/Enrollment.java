package com.school.enrollment.model;

import javax.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Entity
@Table(name = "enrollments")
@Data
public class Enrollment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;

    private String subjectCode;

    private String subjectName;

    private String teacherName;

    private String period;  // ej: "2024-1"

    private LocalDate enrollmentDate;

    @Enumerated(EnumType.STRING)
    private Status status;

    public enum Status {
        ACTIVE, DROPPED, COMPLETED
    }
}
