import { Budgets } from "@/components/budgets";
import { MonthlyComparison, SpendingDonut, SpendingHeatmap } from "@/components/charts";
import { FinanceHeroCard } from "@/components/finance-hero-card";
import { Goals } from "@/components/goals";
import { Header } from "@/components/header";
import { History } from "@/components/history";
import { Insights } from "@/components/insights";
import { SettingsPanel } from "@/components/settings-panel";
import { TrafficLight } from "@/components/traffic-light";

export default function Home() {
  return (
    <div className="space-y-8">
      <Header />
      <div className="grid gap-4 xl:grid-cols-[1.7fr_0.9fr]">
        <FinanceHeroCard />
        <TrafficLight />
      </div>
      <section className="grid gap-4 xl:grid-cols-[0.9fr_1.35fr]">
        <SpendingDonut />
        <MonthlyComparison />
      </section>
      <section className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <SpendingHeatmap />
        <Insights />
      </section>
      <History />
      <Goals />
      <Budgets />
      <SettingsPanel />
    </div>
  );
}
