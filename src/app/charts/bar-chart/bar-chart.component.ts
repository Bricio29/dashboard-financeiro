import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [NgChartsModule, CommonModule],
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.css']
})
export class BarChartComponent {
  public isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false, // Ajuda o gráfico a preencher o espaço do card
    scales: {
      x: { // Agora configuramos o eixo X (horizontal)
        grid: { display: false },
        ticks: { color: '#E2E8F0' }
      },
      y: { // E escondemos o eixo Y (vertical)
        display: false,
        grid: { display: false }
      }
    },
    plugins: {
      legend: { display: false }
    }
  };
  public barChartType: ChartType = 'bar';

  public barChartData: ChartData<'bar'> = {
    labels: [ 'Salário', 'Outras Receitas', '13º salário' ],
    datasets: [
      {
        data: [ 15000, 3000, 3000 ],
        backgroundColor: '#36A2EB',
        hoverBackgroundColor: '#36A2EB',
        borderRadius: 4,
        barPercentage: 0.6
      }
    ]
  };
}