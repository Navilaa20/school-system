import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Enrollment, EnrollmentService } from '../../../core/services/enrollment.service';
import { Student, StudentService } from '../../../core/services/student.service';
import { EnrollmentFormComponent } from '../enrollment-form/enrollment-form.component';

@Component({
  selector: 'app-enrollment-list',
  templateUrl: './enrollment-list.component.html',
  styleUrls: ['./enrollment-list.component.scss']
})
export class EnrollmentListComponent implements OnInit {
  students: Student[] = [];
  enrollments: Enrollment[] = [];
  selectedStudentId: number | null = null;
  displayedColumns = ['subjectCode', 'subjectName', 'teacherName', 'period', 'status', 'actions'];

  constructor(
    private enrollmentService: EnrollmentService,
    private studentService: StudentService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.studentService.getAll().subscribe(s => this.students = s);
  }

  onStudentChange(): void {
    if (!this.selectedStudentId) return;
    this.enrollmentService.getByStudent(this.selectedStudentId).subscribe(e => this.enrollments = e);
  }

  drop(id: number): void {
    this.enrollmentService.drop(id).subscribe(() => {
      this.snackBar.open('Inscripción dada de baja', 'OK', { duration: 3000 });
      this.onStudentChange();
    });
  }

  openForm(): void {
    const ref = this.dialog.open(EnrollmentFormComponent, {
      width: '560px',
      data: { studentId: this.selectedStudentId }
    });
    ref.afterClosed().subscribe(result => {
      if (result) this.onStudentChange();
    });
  }

  getStatusLabel(status?: string): string {
    const map: Record<string, string> = { ACTIVE: 'Activa', DROPPED: 'Baja', COMPLETED: 'Completada' };
    return map[status ?? ''] ?? status ?? '';
  }
}
