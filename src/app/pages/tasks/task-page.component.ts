import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import {
  Task,
  TASK_PRIORITIES,
  TASK_STATUSES,
  TaskFilters,
  TaskPriority,
  TaskStatus,
} from '../../interfaces/task.model';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { UsuarioService } from '../../services/usuario.service';
import { Usuario } from '../../interfaces/usuario.model';
import { ToastrService } from 'ngx-toastr';
import { delay } from 'rxjs/operators';

@Component({
  selector: 'app-task-page',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskFormComponent],
  templateUrl: './task-page.component.html',
})
export class TaskPageComponent implements OnInit {
  tasks: Task[] = [];
  total = 0;
  loading = false;
  errorMessage = '';

  filters: TaskFilters = {
    Prioridad: '',
    Estatus: '',
    UsuarioId: '',
    Page: 1,
    PageSize: 10,
  };

  priorities: TaskPriority[] = TASK_PRIORITIES;
  statuses: TaskStatus[] = TASK_STATUSES;
  usuarios: Usuario[] = [];

  showModal = false;
  selectedTask: Task | null = null;

  showDeleteConfirm = false;
  taskToDelete: Task | null = null;
  deleting = false;

  get totalPages(): number {
    const pageSize = this.filters.PageSize ?? 10;
    return Math.max(1, Math.ceil(this.total / pageSize));
  }

  constructor(private taskService: TaskService, private usuariosService: UsuarioService, private toastr: ToastrService) {
    this.usuarios = this.usuariosService.getPersonas();
  }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.errorMessage = '';

    this.taskService.getTasks(this.filters).pipe(delay(1500)).subscribe({
      next: (res) => {
        this.tasks = res.Datos.map(t => {
          const persona = this.usuarios.find(p => p.UsuarioId === t.UsuarioId);
          return {
            ...t,
            Responsable: persona ? persona.Nombre : 'Sin responsable'
          };
        });
        this.total = res.TotalRecords;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Ocurrió un error al cargar las tareas. Intenta de nuevo.';
        this.loading = false;
      },
    });
  }

  onFilterChange(): void {
    this.filters.Page = 1;
    this.loadTasks();
  }

  clearFilters(): void {
    this.filters = { Prioridad: '', Estatus: '', UsuarioId: '', Page: 1, PageSize: 10 };
    this.loadTasks();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages || page === this.filters.Page) {
      return;
    }
    this.filters.Page = page;
    this.loadTasks();
  }

  openCreateModal(): void {
    this.selectedTask = null;
    this.showModal = true;
  }

  openEditModal(task: Task): void {
    this.selectedTask = task;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedTask = null;
  }

  onTaskSaved(): void {
    this.closeModal();
    this.loadTasks();
  }

  askDeleteConfirmation(task: Task): void {
    this.taskToDelete = task;
    this.showDeleteConfirm = true;
  }

  cancelDelete(): void {
    this.taskToDelete = null;
    this.showDeleteConfirm = false;
  }

  confirmDelete(): void {
    if (!this.taskToDelete) {
      return;
    }
    this.deleting = true;
    this.taskService.deleteTask(this.taskToDelete.TareaId).subscribe({
      next: () => {
        this.deleting = false;
        this.showDeleteConfirm = false;
        this.taskToDelete = null;
        this.toastr.success("La tarea se ha eliminado exitosamente", 'Tarea Eliminada');
        this.loadTasks();
      },
      error: () => {
        this.deleting = false;
        this.toastr.error("Error al eliminar tarea", 'Error');
        this.errorMessage = 'No se pudo eliminar la tarea. Intenta de nuevo.';
        this.showDeleteConfirm = false;
      },
    });
  }

  priorityBadgeClass(p: TaskPriority): string {
    switch (p) {
      case 'Alta':
        return 'bg-red-100 text-red-700';
      case 'Media':
        return 'bg-yellow-100 text-yellow-700';
      case 'Baja':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  }

  statusBadgeClass(s: TaskStatus): string {
    switch (s) {
      case 'Terminada':
        return 'bg-green-100 text-green-700';
      case 'En Progreso':
        return 'bg-blue-100 text-blue-700';
      case 'Pendiente':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  }

  trackByTaskId(_index: number, task: Task): number {
    return task.TareaId;
  }

}
