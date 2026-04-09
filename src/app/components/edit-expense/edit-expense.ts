import { Component, computed, effect, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ExpenseService } from '../../services/expense-service';
import { Expense, ExpenseCategory } from '../../models/expense';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-expense',
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './edit-expense.html',
  styleUrl: './edit-expense.css',
})
export class EditExpense {
  service = inject(ExpenseService);
  router = inject(Router);

  id = input<string>('');
  expense = computed(() => this.service.getExpenseById(this.id()));

  // form fields
  title = '';
  amount: number | null = null;
  category: ExpenseCategory = 'Personal';

  categories = this.service.categories; // signal

  constructor() {
    effect(() => {
      const e = this.expense();
      if (e) {
        this.title = e.title;
        this.amount = e.amount;
        this.category = e.category;
      }
    });
  }

  save() {
    const existing = this.service.getExpenseById(this.id());
    if (!existing) return;

    if (!this.title.trim() || !this.amount || this.amount <= 0) return;

    const updated: Expense = {
      id: existing.id,
      title: this.title.trim(),
      amount: this.amount,
      category: this.category,
    };

    this.service.editExpense(updated);
    this.router.navigateByUrl('/expenses');
  }

  cancel() {
    this.router.navigateByUrl('/expenses');
  }
}
