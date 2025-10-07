// src/app/charts/doughnut-chart/doughnut-chart.component.ts
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common'; // Import isPlatformBrowser
import { ChartData, ChartType } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-doughnut-chart',
  standalone: true,
  imports: [NgChartsModule],
  templateUrl: './doughnut-chart.component.html',
  styleUrls: ['./doughnut-chart.component.css']
})
export class DoughnutChartComponent {
  public isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
  
  // ... (o resto do seu código com doughnutChartLabels, doughnutChartData, etc. continua aqui sem alterações)
  public doughnutChartLabels: string[] = [ 'Supermercado', 'Cartão de crédito', 'Plano de saúde', 'Prestação da casa', 'Presentes' ];
  public doughnutChartData: ChartData<'doughnut'> = {
    labels: this.doughnutChartLabels,
    datasets: [
      {
        data: [ 5850, 2921, 2921, 2447, 1958 ],
        backgroundColor: ['#E13682', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
        hoverBackgroundColor: ['#E13682', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'],
        borderWidth: 0,
      }
    ]
  };
  public doughnutChartType: ChartType = 'doughnut';

  public doughnutChartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '80%', // Aumentamos o furo para o anel ficar mais fino
    plugins: {
      legend: {
        display: true,
        position: 'right',
        labels: {
          color: '#E2E8F0',
          boxWidth: 12,
          font: { size: 12 },
          usePointStyle: true, // Diz para usar um estilo customizado
          pointStyle: 'rectRounded' // Define o estilo como um retângulo arredondado
        }
      }
    }
  };
}