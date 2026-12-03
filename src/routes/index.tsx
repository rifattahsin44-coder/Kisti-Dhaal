import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/features/home";
import { metadata } from "@/components/kistidhal/common";
export const Route = createFileRoute("/")({ head: () => metadata("home"), component: HomePage });
