package com.school.grade.model;

import javax.persistence.*;
import lombok.Data;

@Entity
@Table(name = "grades")
@Data
public class Grade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;

    private String subjectCode;

    private String subjectName;

    private String period;

    private Double firstPartial;

    private Double secondPartial;

    private Double thirdPartial;

    private Double finalGrade;  // calculado automáticamente

    @Enumerated(EnumType.STRING)
    private Status status;

    public enum Status {
        PASSED, FAILED, IN_PROGRESS
    }

    @PrePersist
    @PreUpdate
    public void calculateFinalGrade() {
        if (firstPartial != null && secondPartial != null && thirdPartial != null) {
            this.finalGrade = (firstPartial + secondPartial + thirdPartial) / 3.0;
            this.status = this.finalGrade >= 6.0 ? Status.PASSED : Status.FAILED;
        } else {
            this.status = Status.IN_PROGRESS;
        }
    }
}
