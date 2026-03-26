import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Grade, GradeService } from '../../../core/services/grade.service';
import { Student, StudentService } from '../../../core/services/student.service';
import { GradeFormComponent } from '../grade-form/grade-form.component';

@Component({
  selector: 'app-grade-list',
  templateUrl: './grade-list.component.html',
  styleUrls: ['./grade-list.component.scss']
})
export class GradeListComponent implements OnInit {
  students: Student[] = [];
  grades: Grade[] = [];
  average: number | null = null;
  selectedStudentId: number | null = null;
  selectedStudent: Student | null = null;
  displayedColumns = ['subjectName', 'period', 'firstPartial', 'secondPartial', 'thirdPartial', 'finalGrade', 'status', 'actions'];

  constructor(
    private gradeService: GradeService,
    private studentService: StudentService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.studentService.getAll().subscribe(s => this.students = s);
  }

  onStudentChange(): void {
    if (!this.selectedStudentId) return;
    this.selectedStudent = this.students.find(s => s.id === this.selectedStudentId) || null;
    this.gradeService.getByStudent(this.selectedStudentId).subscribe(g => this.grades = g);
    this.gradeService.getAverage(this.selectedStudentId).subscribe(avg => this.average = avg);
  }

  openForm(grade?: Grade): void {
    const ref = this.dialog.open(GradeFormComponent, {
      width: '580px',
      data: grade ? { grade } : { studentId: this.selectedStudentId }
    });
    ref.afterClosed().subscribe(result => {
      if (result) this.onStudentChange();
    });
  }

  getStatusLabel(status?: string): string {
    const map: Record<string, string> = { PASSED: 'Aprobado', FAILED: 'Reprobado', IN_PROGRESS: 'En curso' };
    return map[status ?? ''] ?? status ?? '';
  }

  downloadPdf(): void {
    if (!this.selectedStudent || this.grades.length === 0) return;

    const student = this.selectedStudent;
    const fecha = new Date().toLocaleDateString('es-GT');

    const rows = this.grades.map(g => `
      <tr>
        <td>${g.subjectName || '—'}</td>
        <td>${g.period || '—'}</td>
        <td>${g.firstPartial ?? '—'}</td>
        <td>${g.secondPartial ?? '—'}</td>
        <td>${g.thirdPartial ?? '—'}</td>
        <td class="${g.finalGrade != null && g.finalGrade >= 6 ? 'pass' : 'fail'}">
          ${g.finalGrade != null ? g.finalGrade.toFixed(2) : '—'}
        </td>
        <td>${this.getStatusLabel(g.status)}</td>
      </tr>`).join('');

    const avgRow = this.average != null ? `
      <tr class="avg-row">
        <td colspan="5" style="text-align:right;font-weight:700;">Promedio General:</td>
        <td class="${this.average >= 6 ? 'pass' : 'fail'}" style="font-weight:700;">
          ${this.average.toFixed(2)}
        </td>
        <td class="${this.average >= 6 ? 'pass' : 'fail'}" style="font-weight:700;">
          ${this.average >= 6 ? 'Aprobado' : 'Reprobado'}
        </td>
      </tr>` : '';

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Calificaciones - ${student.firstName} ${student.lastName}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: Arial, sans-serif; font-size: 12px; color: #333; padding: 20px; }
          .header { background: #3f51b5; color: white; padding: 16px 20px; border-radius: 6px; margin-bottom: 16px; }
          .header h1 { font-size: 18px; margin-bottom: 4px; }
          .header p { font-size: 11px; opacity: 0.85; }
          .info-box { background: #f0f2ff; border: 1px solid #c5cae9; border-radius: 6px; padding: 12px 16px; margin-bottom: 16px; display: flex; gap: 40px; }
          .info-box div { display: flex; flex-direction: column; gap: 4px; }
          .info-box label { font-size: 10px; color: #666; text-transform: uppercase; }
          .info-box span { font-weight: 600; font-size: 13px; }
          .fecha { text-align: right; font-size: 10px; color: #888; margin-bottom: 8px; }
          table { width: 100%; border-collapse: collapse; }
          th { background: #3f51b5; color: white; padding: 8px 10px; text-align: left; font-size: 11px; }
          td { padding: 7px 10px; border-bottom: 1px solid #eee; }
          tr:nth-child(even) td { background: #f8f9ff; }
          .pass { color: #1b5e20; font-weight: 700; }
          .fail { color: #b71c1c; font-weight: 700; }
          .avg-row td { background: #e8eaf6 !important; border-top: 2px solid #3f51b5; }
          .footer { margin-top: 24px; text-align: center; font-size: 10px; color: #aaa; border-top: 1px solid #eee; padding-top: 10px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Reporte de Calificaciones</h1>
          <p>Sistema Escolar</p>
        </div>
        <p class="fecha">Generado: ${fecha}</p>
        <div class="info-box">
          <div>
            <label>Alumno</label>
            <span>${student.firstName} ${student.lastName}</span>
          </div>
          <div>
            <label>Matrícula</label>
            <span>${student.studentCode}</span>
          </div>
          <div>
            <label>Email</label>
            <span>${student.email || '—'}</span>
          </div>
          <div>
            <label>Estado</label>
            <span>${student.status || '—'}</span>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Materia</th>
              <th>Periodo</th>
              <th>1er Parcial</th>
              <th>2do Parcial</th>
              <th>3er Parcial</th>
              <th>Final</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
            ${avgRow}
          </tbody>
        </table>
        <div class="footer">Sistema Escolar — Documento generado automáticamente</div>
        <script>window.onload = function() { window.print(); }</script>
      </body>
      </html>`;

    const win = window.open('', '_blank');
    if (win) {
      win.document.write(html);
      win.document.close();
    }
  }
}
