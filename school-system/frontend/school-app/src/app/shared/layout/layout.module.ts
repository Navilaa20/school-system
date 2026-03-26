import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MainLayoutComponent } from './main-layout/main-layout.component';

@NgModule({
  declarations: [MainLayoutComponent],
  imports: [
    CommonModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    RouterModule.forChild([
      {
        path: '',
        component: MainLayoutComponent,
        children: [
          { path: 'dashboard', loadChildren: () => import('../../features/dashboard/dashboard.module').then(m => m.DashboardModule) },
          { path: 'students',  loadChildren: () => import('../../features/students/students.module').then(m => m.StudentsModule) },
          { path: 'enrollments', loadChildren: () => import('../../features/enrollments/enrollments.module').then(m => m.EnrollmentsModule) },
          { path: 'grades',    loadChildren: () => import('../../features/grades/grades.module').then(m => m.GradesModule) }
        ]
      }
    ])
  ]
})
export class LayoutModule {}
