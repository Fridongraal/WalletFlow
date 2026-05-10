"use client";

import { create } from "zustand";
import type { FinanceData, TransactionKind } from "@/lib/finance-types";

type ExpenseStore = {
  isQuickAddOpen: boolean;
  data: FinanceData | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  openQuickAdd: () => void;
  closeQuickAdd: () => void;
  loadFinanceData: () => Promise<void>;
  addTransaction: (input: { amount: number; type: TransactionKind; categoryId: string; note?: string; date?: string }) => Promise<void>;
};

export const useExpenseStore = create<ExpenseStore>((set) => ({
  isQuickAddOpen: false,
  data: null,
  isLoading: false,
  isSaving: false,
  error: null,
  openQuickAdd: () => set({ isQuickAddOpen: true }),
  closeQuickAdd: () => set({ isQuickAddOpen: false }),
  loadFinanceData: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch("/api/finance", { cache: "no-store" });
      if (!response.ok) throw new Error("Unable to load finance data");
      const data = (await response.json()) as FinanceData;
      set({ data, isLoading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Unable to load finance data", isLoading: false });
    }
  },
  addTransaction: async (input) => {
    set({ isSaving: true, error: null });
    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input)
      });
      if (!response.ok) throw new Error("Unable to save transaction");
      const data = (await response.json()) as FinanceData;
      set({ data, isSaving: false, isQuickAddOpen: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Unable to save transaction", isSaving: false });
    }
  }
}));
