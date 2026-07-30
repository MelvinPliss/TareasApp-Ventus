import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Validador: FechaInicio >= hoy
export const fechaInicioNoPasadaValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const valor = control.value;
  if (valor) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const fechaInicio = new Date(valor);
    if (fechaInicio < hoy) {
      return { fechaPasada: 'La fecha de inicio no puede ser anterior a hoy' };
    }
  }
  return null;
};

// Validador: FechaFinalizacion > FechaInicio
export const fechaFinMayorQueInicioValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const inicio = group.get('FechaInicio')?.value;
  const fin = group.get('FechaFinalizacion')?.value;

  if (inicio && fin && new Date(fin) <= new Date(inicio)) {
    return { fechaInvalida: 'La fecha de finalización debe ser mayor que la de inicio' };
  }
  return null;
};

// Validador: FechaLimite >= FechaInicio y FechaFinalizacion
export const fechaLimiteValidaValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const inicio = group.get('FechaInicio')?.value;
  const fin = group.get('FechaFinalizacion')?.value;
  const limite = group.get('FechaLimite')?.value;

  if (inicio && fin && limite) {
    const fechaInicio = new Date(inicio);
    const fechaFin = new Date(fin);
    const fechaLimite = new Date(limite);

    if (fechaLimite < fechaInicio || fechaLimite < fechaFin) {
      return { fechaLimiteInvalida: 'La fecha límite debe ser mayor o igual que inicio y finalización' };
    }
  }
  return null;
};
