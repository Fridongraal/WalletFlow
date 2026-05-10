"use client";

import { Moon, Globe2, DollarSign, BellRing } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SettingsPanel() {
  const { theme, setTheme } = useTheme();

  return (
    <section id="settings" className="space-y-4">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Profile</p>
        <h2 className="text-2xl font-bold tracking-normal">Settings</h2>
      </div>
      <Card>
        <CardContent className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Currency", value: "USD", icon: DollarSign },
            { label: "Language", value: "English", icon: Globe2 },
            { label: "Notifications", value: "Smart nudges", icon: BellRing },
            { label: "Monthly goal", value: "$1,100", icon: Moon }
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-border bg-background/60 p-4">
              <item.icon className="size-5 text-primary" />
              <p className="mt-3 text-sm text-muted-foreground">{item.label}</p>
              <p className="font-bold">{item.value}</p>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Button variant={theme !== "dark" ? "default" : "outline"} onClick={() => setTheme("light")}>Light</Button>
          <Button variant={theme === "dark" ? "default" : "outline"} onClick={() => setTheme("dark")}>Dark</Button>
        </CardContent>
      </Card>
    </section>
  );
}
