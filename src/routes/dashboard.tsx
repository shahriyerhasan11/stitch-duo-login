import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <DashboardHeader />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <Outlet />
      </main>
      <footer className="border-t border-border/60 bg-muted/30 px-6 py-6">
        <div className="mx-auto max-w-6xl font-serif text-lg text-primary">Bangoma</div>
      </footer>
    </div>
  );
}
