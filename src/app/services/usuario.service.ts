import { Injectable } from '@angular/core';
import { Usuario } from '../interfaces/usuario.model';

@Injectable({
  providedIn: 'root' // disponible en toda la app
})
export class UsuarioService {
  private personas: Usuario[] = [
    { UsuarioId: 1, Nombre: 'Juan Pérez' },
    { UsuarioId: 2, Nombre: 'María López' },
    { UsuarioId: 3, Nombre: 'Carlos Ramírez' },
    { UsuarioId: 4, Nombre: 'Ana Torres' },
    { UsuarioId: 5, Nombre: 'Luis Hernández' },
    { UsuarioId: 6, Nombre: 'Sofía Martínez' },
    { UsuarioId: 7, Nombre: 'Pedro González' },
    { UsuarioId: 8, Nombre: 'Laura Fernández' },
    { UsuarioId: 9, Nombre: 'Miguel Castro' },
    { UsuarioId: 10, Nombre: 'Valeria Díaz' },
  ];

  getPersonas(): Usuario[] {
    return this.personas;
  }
}
