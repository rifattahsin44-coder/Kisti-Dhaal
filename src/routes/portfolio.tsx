import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/features/portfolio";
import { metadata } from "@/components/kistidhal/common";
export const Route = createFileRoute("/portfolio")({
  head: () => metadata("portfolio"),
  component: PortfolioPage,
});
