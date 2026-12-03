import { Check, AlertCircle, TriangleAlert, OctagonAlert, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { pageMeta, type RiskTier } from "@/data/mock";
import type { ReactNode } from "react";

export function Bilingual({
  bn,
  en,
  className = "",
}: {
  bn: string;
  en: string;
  className?: string;
}) {
  return (
    <span className={`bilingual ${className}`}>
      <span className="bn">{bn}</span>
      <span className="en">{en}</span>
    </span>
  );
}
export function RiskChip({ tier }: { tier: RiskTier }) {
  const Icon = { Low: Check, Moderate: AlertCircle, High: TriangleAlert, Critical: OctagonAlert }[
    tier
  ];
  return (
    <span className={`risk-chip risk-${tier.toLowerCase()}`}>
      <Icon size={12} />
      {tier}
    </span>
  );
}
export function PageHeading({
  bn,
  en,
  description,
  badge,
}: {
  bn: string;
  en: string;
  description?: string;
  badge?: string;
}) {
  return (
    <div className="page-heading mb-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1>{bn}</h1>
          <p className="subtitle">{en}</p>
        </div>
        {badge && (
          <span className="pill mt-1 bg-moderate-tint text-banner-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-moderate" />
            {badge}
          </span>
        )}
      </div>
      {description && <p className="description">{description}</p>}
    </div>
  );
}
export function SectionTitle({ bn, en, icon }: { bn: string; en: string; icon?: ReactNode }) {
  return (
    <div className="section-title">
      {icon && <span className="text-primary">{icon}</span>}
      <Bilingual bn={bn} en={en} />
    </div>
  );
}
export function RouteButton({
  to,
  bn,
  en,
  secondary = false,
}: {
  to: "/" | "/replay" | "/portfolio" | "/plan" | "/alert" | "/about";
  bn: string;
  en: string;
  secondary?: boolean;
}) {
  return (
    <Button asChild variant={secondary ? "outline" : "default"} size="lg">
      <Link to={to}>
        <span className="flex flex-col items-start">
          <span className="bn text-sm font-semibold">{bn}</span>
          <span
            className={`text-[10px] font-normal ${secondary ? "text-muted-foreground" : "text-primary-foreground/75"}`}
          >
            {en}
          </span>
        </span>
        <ArrowUpRight className="ml-3" />
      </Link>
    </Button>
  );
}
export function metadata(key: keyof typeof pageMeta) {
  const m = pageMeta[key];
  return {
    meta: [
      { title: m.title },
      { name: "description", content: m.description },
      { property: "og:title", content: m.title },
      { property: "og:description", content: m.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
