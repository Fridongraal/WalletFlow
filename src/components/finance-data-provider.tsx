"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useExpenseStore } from "@/store/expense-store";

export function FinanceDataProvider({ children }: { children: ReactNode }) {
  const loadFinanceData = useExpenseStore((state) => state.loadFinanceData);

  useEffect(() => {
    void loadFinanceData();
  }, [loadFinanceData]);

  return children;
}
