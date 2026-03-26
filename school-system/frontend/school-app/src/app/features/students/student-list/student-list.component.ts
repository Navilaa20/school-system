import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';
import { Student, StudentService } from '../../../core/services/student.service';
import { StudentFormComponent } from '../student-form/student-form.component';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  filtered: Student[] = [];
  searchQuery = '';
  displayedColumns = ['studentCode', 'name', 'email', 'phone', 'status', 'actions'];

  constructor(
    private studentService: StudentService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAll().subscribe(data => {
      this.students = data;
      this.filtered = data;
    });
  }

  onSearch(): void {
    const q = this.searchQuery.toLowerCase();
    this.filtered = this.students.filter(s =>
      s.firstName.toLowerCase().includes(q) ||
      s.lastName.toLowerCase().includes(q) ||
      s.studentCode.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q)
    );
  }

  openForm(student?: Student): void {
    const ref = this.dialog.open(StudentFormComponent, {
      width: '560px',
      data: student ? { ...student } : null
    });

    ref.afterClosed().subscribe(result => {
      if (result) this.loadStudents();
    });
  }

  delete(student: Student): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { message: `¿Eliminar al alumno ${student.firstName} ${student.lastName}?` }
    });

    ref.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.studentService.delete(student.id!).subscribe(() => {
          this.snackBar.open('Alumno eliminado', 'OK', { duration: 3000 });
          this.loadStudents();
        });
      }
    });
  }

  getStatusColor(status?: string): string {
    const map: Record<string, string> = {
      ACTIVE: 'primary',
      INACTIVE: 'warn',
      GRADUATED: 'accent'
    };
    return map[status ?? ''] ?? '';
  }

  getStatusLabel(status?: string): string {
    const map: Record<string, string> = {
      ACTIVE: 'Activo',
      INACTIVE: 'Inactivo',
      GRADUATED: 'Egresado'
    };
    return map[status ?? ''] ?? status ?? '';
  }
}
