import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-category-expense-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-expense-card.component.html',
  styleUrls: ['./category-expense-card.component.css']
})
export class CategoryExpenseCardComponent {
  @Input() category: string = '';
  @Input() value: number = 0;

  private _iconSvg: string = '';
  public safeIconSvg!: SafeHtml;

  constructor(private sanitizer: DomSanitizer) {}

  @Input()
  set iconSvg(svg: string) {
    this._iconSvg = svg;
    this.safeIconSvg = this.sanitizer.bypassSecurityTrustHtml(this._iconSvg);
  }
}