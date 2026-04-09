import { Component, computed, inject, input, output } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { Expense } from '../../models/expense';
import { CurrencyPipe, NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'app-expense-item',
  imports: [CurrencyPipe, NgStyle],
  templateUrl: './expense-item.html',
  styleUrl: './expense-item.css',
})
export class ExpenseItem {
  service = inject(ExpenseService);

  expense = input.required<Expense>();
  deleteExpense = output<string>();
  editExpense = output<string>();

  isHighExpense = computed(() => this.expense().amount > 200);

  categoryColor = computed(() => {
    const map: Record<string, string> = {
      Work: '#0d6efd',
      Personal: '#6c757d',
      Grocery: '#198754',
      Utilities: '#dc3545',
      Shopping: '#6f42c1',
      Travel: '#fd7e14',
      Food: '#20c997',
    };
    return map[this.expense().category] ?? '#212529';
  });

  onDelete() {
    this.deleteExpense.emit(this.expense().id);
  }

  onEdit() {
    this.editExpense.emit(this.expense().id);
  }
}
