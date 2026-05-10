"use client";

import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { formatCurrency, formatShortDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getIcon } from "@/lib/category-icons";
import { useExpenseStore } from "@/store/expense-store";

export function History() {
  const [query, setQuery] = useState("");
  const transactions = useExpenseStore((state) => state.data?.transactions ?? []);
  const filtered = useMemo(
    () =>
      transactions.filter((transaction) =>
        `${transaction.category} ${transaction.merchant} ${transaction.note}`.toLowerCase().includes(query.toLowerCase())
      ),
    [query, transactions]
  );

  return (
    <section id="history" className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Timeline</p>
          <h2 className="text-2xl font-bold tracking-normal">Recent flow</h2>
        </div>
        <Button variant="outline" size="icon" aria-label="Open filters">
          <SlidersHorizontal className="size-5" />
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Movements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative mb-4">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="pl-10" placeholder="Search merchant, category or note" value={query} onChange={(event) => setQuery(event.target.value)} />
          </div>
          <div className="space-y-3">
            {filtered.slice(0, 6).map((transaction, index) => {
              const Icon = getIcon(transaction.icon);
              return (
                <motion.div
                  key={transaction.id}
                  className="flex items-center gap-4 rounded-lg border border-border/70 bg-background/55 p-3"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ x: 3 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <div className="grid size-12 place-items-center rounded-full" style={{ backgroundColor: `${transaction.color}22`, color: transaction.color }}>
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{transaction.merchant}</p>
                    <p className="truncate text-sm text-muted-foreground">{transaction.category} · {transaction.note}</p>
                  </div>
                  <div className="text-right">
                    <p className={transaction.amount > 0 ? "font-bold text-[#1A9B76]" : "font-bold"}>{formatCurrency(transaction.amount)}</p>
                    <p className="text-xs text-muted-foreground">{formatShortDate(transaction.date)}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-5 flex items-center justify-between text-sm text-muted-foreground">
            <span>Page 1 of 3</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Previous</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
