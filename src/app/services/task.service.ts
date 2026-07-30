import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Task, TaskFilters, TaskPayload } from '../interfaces/task.model';
import { ApiResponse } from '../interfaces/apiResponse.interface';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly baseUrl = `${environment.apiUrl}/tasks`;

  constructor(private http: HttpClient) {}

  /**
   * GET /tasks
   * Soporta filtros (prioridad, estatus, usuario) y paginación (page, pageSize)
   */
  getTasks(filters: TaskFilters = {}): Observable<ApiResponse<Task>> {
    let params = new HttpParams();

    if (filters.Prioridad) {
      params = params.set('prioridad', filters.Prioridad);
    }
    if (filters.Estatus) {
      params = params.set('estatus', filters.Estatus);
    }
    if (filters.UsuarioId) {
      params = params.set('usuarioId', filters.UsuarioId);
    }

    params = params.set('page', String(filters.Page ?? 1));
    params = params.set('pageSize', String(filters.PageSize ?? 10));

    return this.http.get<ApiResponse<Task>>(this.baseUrl, { params });
  }

  /** GET /tasks/{id} */
  getTask(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.baseUrl}/${id}`);
  }

  /** POST /tasks */
  createTask(task: TaskPayload): Observable<Task> {
    return this.http.post<Task>(this.baseUrl, task);
  }

  /** PUT /tasks/{id} */
  updateTask(id: number, task: TaskPayload): Observable<Task> {
    task.TareaId = id;
    return this.http.put<Task>(`${this.baseUrl}/${id}`, task);
  }

  /** DELETE /tasks/{id} */
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
