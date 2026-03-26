import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { Grade, GradeService } from '../../../core/services/grade.service';
import { Student, StudentService } from '../../../core/services/student.service';

@Component({
  selector: 'app-grade-form',
  templateUrl: './grade-form.component.html',
  styleUrls: ['./grade-form.component.scss']
})
export class GradeFormComponent implements OnInit {
  form!: FormGroup;
  loading = false;
  isEdit = false;
  students: Student[] = [];
  preview: number | null = null;

  constructor(
    private fb: FormBuilder,
    private gradeService: GradeService,
    private studentService: StudentService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<GradeFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { grade?: Grade; studentId?: number } | null
  ) {}

  ngOnInit(): void {
    this.isEdit = !!this.data?.grade;
    this.studentService.getAll().subscribe(s => this.students = s);

    this.form = this.fb.group({
      studentId:    [this.data?.grade?.studentId ?? this.data?.studentId ?? null, Validators.required],
      subjectCode:  [this.data?.grade?.subjectCode  ?? '', Validators.required],
      subjectName:  [this.data?.grade?.subjectName  ?? '', Validators.required],
      period:       [this.data?.grade?.period       ?? '', Validators.required],
      firstPartial: [this.data?.grade?.firstPartial  ?? null, [Validators.min(0), Validators.max(10)]],
      secondPartial:[this.data?.grade?.secondPartial ?? null, [Validators.min(0), Validators.max(10)]],
      thirdPartial: [this.data?.grade?.thirdPartial  ?? null, [Validators.min(0), Validators.max(10)]]
    });

    // Calcular promedio en tiempo real
    this.form.valueChanges.subscribe(() => this.calcPreview());
    this.calcPreview();
  }

  calcPreview(): void {
    const { firstPartial, secondPartial, thirdPartial } = this.form.value;
    if (firstPartial != null && secondPartial != null && thirdPartial != null) {
      this.preview = (Number(firstPartial) + Number(secondPartial) + Number(thirdPartial)) / 3;
    } else {
      this.preview = null;
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;

    const grade: Grade = this.form.value;
    const request = this.isEdit
      ? this.gradeService.update(this.data!.grade!.id!, grade)
      : this.gradeService.create(grade);

    request.subscribe({
      next: () => {
        this.snackBar.open(
          this.isEdit ? 'Calificación actualizada' : 'Calificación registrada',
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
