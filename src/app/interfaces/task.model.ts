export type TaskPriority = 'Baja' | 'Media' | 'Alta';

export type TaskStatus = 'Pendiente' | 'En Progreso' | 'Terminada';

export interface Task {
  TareaId: number;
  Titulo: string;
  Descripcion: string;
  UsuarioId: number;
  Prioridad: TaskPriority;
  Estatus: TaskStatus;
  FechaInicio: string; // formato ISO (yyyy-MM-dd)
  FechaFinalizacion: string; // formato ISO (yyyy-MM-dd)
  FechaLimite: string; // formato ISO (yyyy-MM-dd)
  Responsable?: string;
}

/** Payload usado al crear o editar una tarea (sin id) */
export type TaskPayload = Omit<Task, 'id'>;

export interface TaskFilters {
  Prioridad?: TaskPriority | '';
  Estatus?: TaskStatus | '';
  UsuarioId?: string;
  Page?: number;
  PageSize?: number;
}

export const TASK_PRIORITIES: TaskPriority[] = ['Baja', 'Media', 'Alta'];
export const TASK_STATUSES: TaskStatus[] = ['Pendiente', 'En Progreso', 'Terminada'];
