import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/weekly-exam")({
  component: () => <Outlet />,
});
