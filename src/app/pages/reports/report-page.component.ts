import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from '../../services/report.service';
import { UserReport } from '../../interfaces/report.model';
import { delay } from 'rxjs/operators';

@Component({
  selector: 'app-report-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './report-page.component.html',
})
export class ReportPageComponent implements OnInit {
  reports: UserReport[] = [];
  loading = false;
  errorMessage = '';

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.loading = true;
    this.errorMessage = '';

    this.reportService.getPendingTasksReport().pipe(delay(1500)).subscribe({
      next: (res) => {
        this.reports = res.Datos;        
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Ocurrió un error al cargar el reporte. Intenta de nuevo.';
        this.loading = false;
      },
    });
  }

  trackByUsuario(_index: number, report: UserReport): number {
    return report.Id;
  }
}
