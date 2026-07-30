import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import {
  TASK_PRIORITIES,
  TASK_STATUSES,
  Task,
  TaskPayload,
  TaskPriority,
  TaskStatus,
} from '../../interfaces/task.model';
import { Usuario } from '../../interfaces/usuario.model';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { delayWhen, timer } from 'rxjs';
import { fechaFinMayorQueInicioValidator, fechaInicioNoPasadaValidator, fechaLimiteValidaValidator } from '../../utils/validators';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
})
export class TaskFormComponent implements OnChanges {
  @Input() task: Task | null = null;
  @Input() usuarios: Usuario[] | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  form: FormGroup;
  saving = false;
  errorMessage = '';
  msgToast = ''; titleToast = '';
  priorities: TaskPriority[] = TASK_PRIORITIES;
  statuses: TaskStatus[] = TASK_STATUSES;
  
  constructor(private fb: FormBuilder, private taskService: TaskService, private toastr: ToastrService) {
    this.form = this.fb.group({
      Titulo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      UsuarioId: ['', [Validators.required]],
      Descripcion: ['', [Validators.required]],
      Prioridad: ['', [Validators.required]],
      Estatus: ['', [Validators.required]],
      FechaInicio: ['', [Validators.required, fechaInicioNoPasadaValidator]],
      FechaFinalizacion: ['', [Validators.required]],
      FechaLimite: ['', [Validators.required]],
    }, { validators: [fechaFinMayorQueInicioValidator, fechaLimiteValidaValidator] });

  }

  ngOnChanges(): void {
    this.errorMessage = '';

    if (this.task) {
      this.form.reset({
        Titulo: this.task.Titulo,
        UsuarioId: this.task.UsuarioId,
        Descripcion: this.task.Descripcion,
        Prioridad: this.task.Prioridad,
        Estatus: this.task.Estatus,
        FechaInicio: this.task.FechaInicio ? this.task.FechaInicio.substring(0, 10) : '',
        FechaFinalizacion: this.task.FechaFinalizacion ? this.task.FechaFinalizacion.substring(0, 10) : '',
        FechaLimite: this.task.FechaLimite ? this.task.FechaLimite.substring(0, 10) : '',
      });
      this.titleToast = 'Tarea Actualizada';
      this.msgToast = 'La tarea se actualizo correctamente';
    } else {
      this.form.reset({
        Titulo: '',
        UsuarioId: '',
        Descripcion: '',
        Prioridad: '',
        Estatus: '',
        FechaInicio: '',
        FechaFinalizacion: '',
        FechaLimite: '',
      });

      this.titleToast = 'Tarea Agregada'
      this.msgToast = 'La tarea se agrego correctamente';
    }
  }

  isInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  errorFor(controlName: string): string {
    const control = this.form.get(controlName);
    if (!control || !control.errors) {
      return '';
    }
    if (control.errors['required']) {
      return 'Este campo es obligatorio.';
    }
    if (control.errors['minlength']) {
      return `Debe tener al menos ${control.errors['minlength'].requiredLength} caracteres.`;
    }
    if (control.errors['maxlength']) {
      return `No debe exceder ${control.errors['maxlength'].requiredLength} caracteres.`;
    }
    return 'Valor inválido.';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const payload: TaskPayload = this.form.value;

    const request$ = this.task
      ? this.taskService.updateTask(this.task.TareaId, payload)
      : this.taskService.createTask(payload);

    request$.pipe(delayWhen(() => timer(1500)) // retrasa la emisión 1.5s
    ).subscribe({
      next: () => {
        this.saving = false;
        this.saved.emit();
        this.toastr.success(this.msgToast, this.titleToast);
      },
      error: (err: HttpErrorResponse) => {
        this.saving = false;
        this.errorMessage = err.message;
        this.toastr.error('Ocurrió un error al guardar la tarea', 'Error');
      },
    });
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
