"use client";

import { Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";
import { useExpenseStore } from "@/store/expense-store";

export function SpendingDonut() {
  const categories = useExpenseStore((state) => state.data?.categories.filter((category) => category.type === "EXPENSE" && category.amount > 0) ?? []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending mix</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={categories.length ? categories : [{ id: "empty", name: "No expenses yet", amount: 1, color: "#D8D0C5" }]} innerRadius={64} outerRadius={92} paddingAngle={3} dataKey="amount" nameKey="name">
                {categories.map((entry) => (
                  <Cell key={entry.id} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {categories.slice(0, 4).map((category) => (
            <div key={category.id} className="flex items-center gap-2 text-sm">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: category.color }} />
              <span className="text-muted-foreground">{category.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function MonthlyComparison() {
  const monthlySeries = useExpenseStore((state) => state.data?.monthlySeries ?? []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly rhythm</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer>
            <LineChart data={monthlySeries} margin={{ left: -20, right: 12, top: 12 }}>
              <XAxis dataKey="day" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
              <Tooltip formatter={(value) => formatCurrency(Number(value))} />
              <Line type="monotone" dataKey="previous" stroke="#A78BFA" strokeWidth={3} dot={false} strokeDasharray="5 5" />
              <Line type="monotone" dataKey="current" stroke="#4F7CFF" strokeWidth={4} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function SpendingHeatmap() {
  const heatmap = useExpenseStore((state) => state.data?.heatmap ?? []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending heatmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-2" aria-label="Monthly spending heatmap">
          {heatmap.map((item) => {
            const opacity = Math.min(1, 0.18 + item.value / 130);
            return (
              <div
                key={item.day}
                className="aspect-square rounded-md border border-border"
                style={{ backgroundColor: `rgba(79, 124, 255, ${opacity})` }}
                title={`Day ${item.day}: ${formatCurrency(item.value)}`}
              />
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>Less</span>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  );
}
