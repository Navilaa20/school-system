import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Enrollment, EnrollmentService } from '../../../core/services/enrollment.service';
import { Student, StudentService } from '../../../core/services/student.service';

@Component({
  selector: 'app-enrollment-form',
  templateUrl: './enrollment-form.component.html',
  styleUrls: ['./enrollment-form.component.scss']
})
export class EnrollmentFormComponent implements OnInit {
  form!: FormGroup;
  loading = false;
  students: Student[] = [];

  constructor(
    private fb: FormBuilder,
    private enrollmentService: EnrollmentService,
    private studentService: StudentService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<EnrollmentFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { studentId?: number } | null
  ) {}

  ngOnInit(): void {
    this.studentService.getAll().subscribe(s => this.students = s);

    this.form = this.fb.group({
      studentId:   [this.data?.studentId ?? null, Validators.required],
      subjectCode: ['', Validators.required],
      subjectName: ['', Validators.required],
      teacherName: ['', Validators.required],
      period:      ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;

    const enrollment: Enrollment = this.form.value;
    this.enrollmentService.create(enrollment).subscribe({
      next: () => {
        this.snackBar.open('Inscripción registrada', 'OK', { duration: 3000 });
        this.dialogRef.close(true);
      },
      error: () => {
        this.snackBar.open('Error al registrar inscripción', 'OK', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }
}
