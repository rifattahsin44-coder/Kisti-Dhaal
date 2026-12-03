import { createFileRoute } from "@tanstack/react-router";
import { ReplayPage } from "@/features/replay";
import { metadata } from "@/components/kistidhal/common";
export const Route = createFileRoute("/replay")({
  head: () => metadata("replay"),
  component: ReplayPage,
});
