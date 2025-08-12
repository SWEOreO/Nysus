import { expenseFormState } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type State = {
  allExpenses: expenseFormState[];
  balance: number;
};

type Actions = {
  addExpense: (expense: Omit<expenseFormState, "id">) => void;
  updateExpense: (id: string, expense: Omit<expenseFormState, "id">) => void;
};

const initialState: State = {
  allExpenses: [],
  balance: 10000,
};

export type ExpensesStore = State & Actions;

export const createExpensesStore = (init = initialState) => {
  return create(
    persist<ExpensesStore>(
      (set, get) => ({
        ...init,
        addExpense: (expense: Omit<expenseFormState, "id">) => {
          const curr = get().allExpenses;
          const newExpense = { ...expense, id: Date.now().toString() };
          const allExpenses = [...curr, newExpense];
          const formattedExpense = expense?.isExpense
            ? 0 - (expense?.expense ?? 0)
            : (expense.expense ?? 0);
          const balance = get().balance + formattedExpense;
          set({ allExpenses, balance });
        },
        updateExpense: (id: string, expense: Omit<expenseFormState, "id">) => {
          const curr = get().allExpenses;
          const allExpenses = curr.map((exp) =>
            exp.id === id ? { ...expense, id } : exp,
          );

          // Recalculate balance
          const oldExpense = curr.find((exp) => exp.id === id);
          const oldAmount = oldExpense?.isExpense
            ? 0 - (oldExpense?.expense ?? 0)
            : (oldExpense?.expense ?? 0);
          const newAmount = expense?.isExpense
            ? 0 - (expense?.expense ?? 0)
            : (expense.expense ?? 0);

          const balance = get().balance - oldAmount + newAmount;
          set({ allExpenses, balance });
        },
        reset: () => set(initialState),
      }),
      {
        name: "expenses",
      },
    ),
  );
};
