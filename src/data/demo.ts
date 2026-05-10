import {
  Bike,
  Coffee,
  Dumbbell,
  Gamepad2,
  Monitor,
  Plane,
  Repeat,
  Shield,
  Train,
  Utensils,
  Wallet
} from "lucide-react";

export const categories = [
  { id: "food", name: "Food", icon: Utensils, color: "#4F7CFF", amount: 528 },
  { id: "transport", name: "Transport", icon: Train, color: "#37C99E", amount: 318 },
  { id: "subscriptions", name: "Subscriptions", icon: Repeat, color: "#A78BFA", amount: 176 },
  { id: "gym", name: "Gym", icon: Dumbbell, color: "#F2B84B", amount: 132 },
  { id: "gaming", name: "Gaming", icon: Gamepad2, color: "#FF7A7A", amount: 96 },
  { id: "coffee", name: "Coffee", icon: Coffee, color: "#8B5E3C", amount: 74 }
];

export const monthlySeries = [
  { day: "1", current: 82, previous: 110 },
  { day: "5", current: 220, previous: 190 },
  { day: "10", current: 480, previous: 510 },
  { day: "15", current: 720, previous: 790 },
  { day: "20", current: 980, previous: 1080 },
  { day: "25", current: 1260, previous: 1430 },
  { day: "30", current: 1518, previous: 1680 }
];

export const transactions = [
  { id: "t1", category: "Food", merchant: "Green Bowl", note: "Lunch with team", amount: -44.8, date: "2026-05-09", icon: Utensils, color: "#4F7CFF" },
  { id: "t2", category: "Transport", merchant: "Metro", note: "Weekly pass", amount: -18.4, date: "2026-05-08", icon: Train, color: "#37C99E" },
  { id: "t3", category: "Coffee", merchant: "Momo Coffee", note: "Flat white", amount: -7.2, date: "2026-05-08", icon: Coffee, color: "#8B5E3C" },
  { id: "t4", category: "Income", merchant: "Acme Studio", note: "Monthly salary", amount: 4200, date: "2026-05-01", icon: Wallet, color: "#37C99E" },
  { id: "t5", category: "Subscriptions", merchant: "Figma", note: "Design tools", amount: -29.99, date: "2026-05-06", icon: Repeat, color: "#A78BFA" },
  { id: "t6", category: "Gym", merchant: "Urban Fit", note: "Membership", amount: -65, date: "2026-05-04", icon: Dumbbell, color: "#F2B84B" },
  { id: "t7", category: "Gaming", merchant: "Steam", note: "Weekend sale", amount: -54, date: "2026-05-03", icon: Gamepad2, color: "#FF7A7A" },
  { id: "t8", category: "Transport", merchant: "Cabify", note: "Late ride", amount: -26.1, date: "2026-04-28", icon: Bike, color: "#37C99E" }
];

export const goals = [
  { name: "Italy trip", current: 1680, target: 3200, date: "Oct 20", icon: Plane, color: "#4F7CFF" },
  { name: "New PC", current: 940, target: 2400, date: "Sep 5", icon: Monitor, color: "#A78BFA" },
  { name: "Emergency fund", current: 3750, target: 6000, date: "Jan 10", icon: Shield, color: "#37C99E" }
];

export const budgets = [
  { category: "Food", spent: 301, limit: 420, color: "#4F7CFF" },
  { category: "Transport", spent: 122, limit: 160, color: "#37C99E" },
  { category: "Subscriptions", spent: 74, limit: 90, color: "#A78BFA" },
  { category: "Gaming", spent: 54, limit: 120, color: "#FF7A7A" }
];

export const heatmap = Array.from({ length: 35 }, (_, index) => {
  const wave = Math.abs(Math.sin(index * 0.85));
  return {
    day: index + 1,
    value: Math.round(wave * 95 + (index % 6 === 0 ? 45 : 0))
  };
});
