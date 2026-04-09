import { Injectable, signal, computed } from '@angular/core';
import { Expense, ExpenseCategory } from '../models/expense';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  expenses = signal<Expense[]>([]);

  categories = signal<ExpenseCategory[]>([
    'Work',
    'Personal',
    'Grocery',
    'Utilities',
    'Shopping',
    'Travel',
    'Food',
  ]);

  transactionCount = computed(() => this.expenses().length);

  totalExpense = computed(() =>
    this.expenses().reduce((total, expense) => total + expense.amount, 0),
  );

  highestExpense = computed(() =>
    this.expenses().reduce((max, expense) => (expense.amount > max ? expense.amount : max), 0),
  );

  averageExpense = computed(() =>
    this.transactionCount() > 0 ? this.totalExpense() / this.transactionCount() : 0,
  );

  addExpense(expense: Expense) {
    this.expenses.update((currentExpenses) => [
      ...currentExpenses,
      { ...expense, id: this.generateExpenseId() },
    ]);
  }

  deleteExpense(id: string) {
    this.expenses.update((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== id),
    );
  }

  editExpense(updated: Expense) {
    this.expenses.update((currentExpenses) =>
      currentExpenses.map((expense) => (expense.id === updated.id ? updated : expense)),
    );
  }

  getExpenseById(id: string) {
    return this.expenses().find((expense) => expense.id === id);
  }

  private generateExpenseId = () => {
    return Date.now() + '-' + Math.floor(Math.random() * 1000);
  };
}
