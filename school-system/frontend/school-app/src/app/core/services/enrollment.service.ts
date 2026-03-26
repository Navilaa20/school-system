import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Enrollment {
  id?: number;
  studentId: number;
  subjectCode: string;
  subjectName: string;
  teacherName: string;
  period: string;
  enrollmentDate?: string;
  status?: 'ACTIVE' | 'DROPPED' | 'COMPLETED';
}

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private url = `${environment.enrollmentUrl}/enrollments`;

  constructor(private http: HttpClient) {}

  getByStudent(studentId: number): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.url}/student/${studentId}`);
  }

  create(enrollment: Enrollment): Observable<Enrollment> {
    return this.http.post<Enrollment>(this.url, enrollment);
  }

  drop(id: number): Observable<Enrollment> {
    return this.http.patch<Enrollment>(`${this.url}/${id}/drop`, {});
  }
}
