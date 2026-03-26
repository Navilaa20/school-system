import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Grade {
  id?: number;
  studentId: number;
  subjectCode: string;
  subjectName: string;
  period: string;
  firstPartial?: number;
  secondPartial?: number;
  thirdPartial?: number;
  finalGrade?: number;
  status?: 'PASSED' | 'FAILED' | 'IN_PROGRESS';
}

@Injectable({ providedIn: 'root' })
export class GradeService {
  private url = `${environment.gradeUrl}/grades`;

  constructor(private http: HttpClient) {}

  getByStudent(studentId: number): Observable<Grade[]> {
    return this.http.get<Grade[]>(`${this.url}/student/${studentId}`);
  }

  getAverage(studentId: number): Observable<number> {
    return this.http.get<number>(`${this.url}/student/${studentId}/average`);
  }

  create(grade: Grade): Observable<Grade> {
    return this.http.post<Grade>(this.url, grade);
  }

  update(id: number, grade: Grade): Observable<Grade> {
    return this.http.put<Grade>(`${this.url}/${id}`, grade);
  }
}
