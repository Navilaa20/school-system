import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Student, StudentService } from '../../../core/services/student.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  loading = false;

  statusOptions = [
    { value: 'ACTIVE',    label: 'Activo' },
    { value: 'INACTIVE',  label: 'Inactivo' },
    { value: 'GRADUATED', label: 'Egresado' }
  ];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<StudentFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Student | null
  ) {}

  ngOnInit(): void {
    this.isEdit = !!this.data;
    this.form = this.fb.group({
      firstName:   [this.data?.firstName   ?? '', Validators.required],
      lastName:    [this.data?.lastName    ?? '', Validators.required],
      email:       [this.data?.email       ?? '', [Validators.required, Validators.email]],
      studentCode: [this.data?.studentCode ?? '', Validators.required],
      birthDate:   [this.data?.birthDate   ?? ''],
      phone:       [this.data?.phone       ?? ''],
      address:     [this.data?.address     ?? ''],
      status:      [this.data?.status      ?? 'ACTIVE']
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;

    const student: Student = this.form.value;
    const request = this.isEdit
      ? this.studentService.update(this.data!.id!, student)
      : this.studentService.create(student);

    request.subscribe({
      next: () => {
        this.snackBar.open(
          this.isEdit ? 'Alumno actualizado' : 'Alumno creado',
          'OK', { duration: 3000 }
        );
        this.dialogRef.close(true);
      },
      error: () => {
        this.snackBar.open('Error al guardar', 'OK', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }
}
