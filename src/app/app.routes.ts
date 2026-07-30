import { Routes } from '@angular/router';
import { TaskPageComponent } from './pages/tasks/task-page.component';
import { ReportPageComponent } from './pages/reports/report-page.component';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TaskPageComponent, title: 'Tareas' },
  { path: 'reports', component: ReportPageComponent, title: 'Reportes' },
  { path: '**', redirectTo: 'tasks' },
];
