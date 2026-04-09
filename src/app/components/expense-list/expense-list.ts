import { Component, inject } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseItem } from '../expense-item/expense-item';
import { Router } from '@angular/router';

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseItem],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList {
  service = inject(ExpenseService);
  router = inject(Router);

  onDelete(id: string) {
    this.service.deleteExpense(id);
  }

  onEdit(id: string) {
    this.router.navigate(['/edit', id]);
  }
}
