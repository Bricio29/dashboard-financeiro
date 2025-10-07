// src/app/components/account-list/account-list.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necessário para *ngFor, ngClass e Pipes

// Definindo uma estrutura para nossas contas
interface Account {
  name: string;
  balance: number;
}

@Component({
  selector: 'app-account-list',
  standalone: true,
  imports: [CommonModule], // Importe o CommonModule
  templateUrl: './account-list.component.html',
  styleUrls: ['./account-list.component.css']
})
export class AccountListComponent {
  accounts: Account[] = [
    { name: 'CAIXOXA', balance: 6616 },
    { name: 'BUBANK', balance: -900 },
    { name: 'WISA', balance: -1500 }
  ];
}