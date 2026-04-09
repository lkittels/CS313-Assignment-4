import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../services/expense-service';
import { ExpenseCategory } from '../../models/expense';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-expense',
  imports: [FormsModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css',
})
export class AddExpense {
  service = inject(ExpenseService);
  router = inject(Router);

  title = '';
  amount: number | null = null;
  category: ExpenseCategory = this.service.categories()[0];

  categories = this.service.categories;

  submit() {
    if (!this.title.trim() || !this.amount || this.amount <= 0) {
      return;
    }

    this.service.addExpense({
      id: '',
      title: this.title.trim(),
      amount: this.amount,
      category: this.category,
    });

    this.title = '';
    this.amount = null;
    this.category = this.service.categories()[0];

    this.router.navigateByUrl('/expenses');
  }
}
