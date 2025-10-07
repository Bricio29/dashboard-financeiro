import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- IMPORTE ISSO

@Component({
  selector: 'app-summary-card',
  standalone: true,  // <-- ADICIONE ESTA LINHA
  imports: [CommonModule], // <-- ADICIONE ESTA LINHA para usar o Pipe 'currency'
  templateUrl: './summary-card.component.html',
  styleUrls: ['./summary-card.component.css']
})
export class SummaryCardComponent {
  @Input() title: string = '';
  @Input() value: number = 0;
  @Input() icon: string = '';
}