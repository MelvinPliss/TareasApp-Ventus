import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { UserReport } from '../interfaces/report.model';
import { ApiResponse } from '../interfaces/apiResponse.interface';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private readonly baseUrl = `${environment.apiUrl}/reports`;

  constructor(private http: HttpClient) {}

  /** GET /reports/pending-tasks */
  getPendingTasksReport(): Observable<ApiResponse<UserReport>> {
    return this.http.get<ApiResponse<UserReport>>(`${this.baseUrl}/pending-tasks`);
  }
}
