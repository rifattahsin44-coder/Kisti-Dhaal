import { createFileRoute } from "@tanstack/react-router";
import { AlertPage } from "@/features/alert";
import { metadata } from "@/components/kistidhal/common";
export const Route = createFileRoute("/alert")({
  head: () => metadata("alert"),
  component: AlertPage,
});
