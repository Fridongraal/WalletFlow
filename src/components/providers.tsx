"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { FinanceDataProvider } from "@/components/finance-data-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <FinanceDataProvider>{children}</FinanceDataProvider>
    </ThemeProvider>
  );
}
