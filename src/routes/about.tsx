import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/features/about";
import { metadata } from "@/components/kistidhal/common";
export const Route = createFileRoute("/about")({
  head: () => metadata("about"),
  component: AboutPage,
});
