import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { StudentService } from '../../core/services/student.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  totalStudents = 0;
  activeStudents = 0;

  cards = [
    { label: 'Total Alumnos',    value: () => this.totalStudents,  icon: 'people',     color: '#3f51b5', route: '/students' },
    { label: 'Alumnos Activos',  value: () => this.activeStudents, icon: 'how_to_reg', color: '#4caf50', route: '/students' },
    { label: 'Inscripciones',    value: () => '—',                 icon: 'assignment', color: '#ff9800', route: '/enrollments' },
    { label: 'Calificaciones',   value: () => '—',                 icon: 'grade',      color: '#e91e63', route: '/grades' },
  ];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.studentService.getAll().subscribe(students => {
      this.totalStudents = students.length;
      this.activeStudents = students.filter(s => s.status === 'ACTIVE').length;
    });
  }
}
