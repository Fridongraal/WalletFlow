import { Bell, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header id="home" className="flex flex-col gap-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Good afternoon, Tiago</p>
        <h1 className="mt-1 text-3xl font-bold tracking-normal text-foreground sm:text-4xl">Your money feels calm today.</h1>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" aria-label="Notifications">
          <Bell className="size-5" />
        </Button>
        <button className="flex items-center gap-3 rounded-full border border-border bg-card px-2 py-2 shadow-soft" aria-label="Open profile menu">
          <span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">T</span>
          <ChevronDown className="mr-1 size-4 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}
