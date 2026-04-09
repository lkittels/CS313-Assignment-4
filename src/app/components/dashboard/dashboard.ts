import { Component, inject } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CurrencyPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  service = inject(ExpenseService);
}
