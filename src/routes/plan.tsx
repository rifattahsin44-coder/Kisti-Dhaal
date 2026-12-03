import { createFileRoute } from "@tanstack/react-router";
import { PlanPage } from "@/features/plan";
import { metadata } from "@/components/kistidhal/common";
export const Route = createFileRoute("/plan")({
  head: () => metadata("plan"),
  component: PlanPage,
});
