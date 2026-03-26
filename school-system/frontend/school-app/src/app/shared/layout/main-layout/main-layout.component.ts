import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent {
  navItems = [
    { label: 'Dashboard',     icon: 'dashboard',   route: '/dashboard' },
    { label: 'Estudiantes',   icon: 'people',      route: '/students' },
    { label: 'Inscripciones', icon: 'assignment',  route: '/enrollments' },
    { label: 'Calificaciones',icon: 'grade',       route: '/grades' },
  ];

  constructor(public auth: AuthService) {}
}
