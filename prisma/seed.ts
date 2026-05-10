import { PrismaClient, TransactionType, InsightType } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  { name: "Food", slug: "food", icon: "Utensils", color: "#4F7CFF" },
  { name: "Transport", slug: "transport", icon: "Train", color: "#37C99E" },
  { name: "Subscriptions", slug: "subscriptions", icon: "Repeat", color: "#A78BFA" },
  { name: "Gym", slug: "gym", icon: "Dumbbell", color: "#F2B84B" },
  { name: "Gaming", slug: "gaming", icon: "Gamepad2", color: "#FF7A7A" },
  { name: "Coffee", slug: "coffee", icon: "Coffee", color: "#8B5E3C" },
  { name: "Salary", slug: "salary", icon: "Wallet", color: "#37C99E", type: TransactionType.INCOME }
];

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@walletflow.app" },
    update: {},
    create: {
      email: "demo@walletflow.app",
      name: "Tiago",
      currency: "USD",
      locale: "en",
      monthlyTarget: 1100
    }
  });

  const createdCategories = await Promise.all(
    categories.map((category) =>
      prisma.category.upsert({
        where: { userId_slug: { userId: user.id, slug: category.slug } },
        update: category,
        create: { ...category, userId: user.id }
      })
    )
  );

  const bySlug = Object.fromEntries(createdCategories.map((category) => [category.slug, category]));
  await prisma.transaction.deleteMany({ where: { userId: user.id } });

  const today = new Date();
  const transactions = [
    { slug: "salary", type: TransactionType.INCOME, amount: 4200, merchant: "Acme Studio", note: "Monthly salary", daysAgo: 9 },
    { slug: "food", amount: 44.8, merchant: "Green Bowl", note: "Lunch with team", daysAgo: 1 },
    { slug: "transport", amount: 18.4, merchant: "Metro", note: "Weekly pass", daysAgo: 2 },
    { slug: "coffee", amount: 7.2, merchant: "Momo Coffee", note: "Flat white", daysAgo: 2 },
    { slug: "subscriptions", amount: 29.99, merchant: "Figma", note: "Design tools", daysAgo: 4 },
    { slug: "gym", amount: 65, merchant: "Urban Fit", note: "Membership", daysAgo: 6 },
    { slug: "gaming", amount: 54, merchant: "Steam", note: "Weekend sale", daysAgo: 7 },
    { slug: "food", amount: 86.2, merchant: "Mercado Fresh", note: "Groceries", daysAgo: 8 },
    { slug: "transport", amount: 26.1, merchant: "Cabify", note: "Late ride", daysAgo: 12 },
    { slug: "coffee", amount: 6.8, merchant: "Cafe Club", note: "Morning coffee", daysAgo: 14 }
  ];

  await prisma.transaction.createMany({
    data: transactions.map((transaction) => {
      const date = new Date(today);
      date.setDate(today.getDate() - transaction.daysAgo);
      return {
        userId: user.id,
        categoryId: bySlug[transaction.slug].id,
        type: transaction.type ?? TransactionType.EXPENSE,
        amount: transaction.amount,
        merchant: transaction.merchant,
        note: transaction.note,
        occurredAt: date
      };
    })
  });

  await prisma.budget.deleteMany({ where: { userId: user.id } });
  const month = new Date(today.getFullYear(), today.getMonth(), 1);
  await prisma.budget.createMany({
    data: [
      { userId: user.id, categoryId: bySlug.food.id, amount: 420, spent: 301, month },
      { userId: user.id, categoryId: bySlug.transport.id, amount: 160, spent: 122, month },
      { userId: user.id, categoryId: bySlug.subscriptions.id, amount: 90, spent: 74, month },
      { userId: user.id, categoryId: bySlug.gaming.id, amount: 120, spent: 54, month }
    ]
  });

  await prisma.savingsGoal.deleteMany({ where: { userId: user.id } });
  await prisma.savingsGoal.createMany({
    data: [
      { userId: user.id, name: "Italy trip", targetAmount: 3200, currentAmount: 1680, targetDate: new Date("2026-10-20"), color: "#4F7CFF", icon: "Plane" },
      { userId: user.id, name: "New PC", targetAmount: 2400, currentAmount: 940, targetDate: new Date("2026-09-05"), color: "#A78BFA", icon: "Monitor" },
      { userId: user.id, name: "Emergency fund", targetAmount: 6000, currentAmount: 3750, targetDate: new Date("2027-01-10"), color: "#37C99E", icon: "Shield" }
    ]
  });

  await prisma.monthlySummary.deleteMany({ where: { userId: user.id } });
  await prisma.monthlySummary.createMany({
    data: [
      { userId: user.id, month: new Date("2026-04-01"), income: 4100, expenses: 2025, savings: 930, balance: 2075 },
      { userId: user.id, month, income: 4200, expenses: 1840, savings: 1040, balance: 2360 }
    ]
  });

  await prisma.insight.deleteMany({ where: { userId: user.id } });
  await prisma.insight.createMany({
    data: [
      { userId: user.id, type: InsightType.TREND, title: "Transport is warming up", body: "You spent 15% more on rides than last month. Fridays are driving most of the change.", score: 72 },
      { userId: user.id, type: InsightType.HABIT, title: "Friday is your high-spend day", body: "Your average Friday spend is 1.8x higher than the rest of the week.", score: 81 },
      { userId: user.id, type: InsightType.GOAL, title: "New PC is 4 months away", body: "At your current saving pace, you can reach this goal in early September.", score: 88 }
    ]
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
