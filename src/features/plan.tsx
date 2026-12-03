import { useState } from "react";
import {
  CalendarClock,
  CalendarDays,
  Wallet,
  ListOrdered,
  Phone,
  ArrowRight,
  Sprout,
  ShieldCheck,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  cohorts,
  repaymentOptions,
  comparisons,
  defaultOptions,
  optionScenarios,
} from "@/data/mock";
import { usePrototype } from "@/components/kistidhal/state";
import {
  Bilingual,
  RiskChip,
  PageHeading,
  RouteButton,
  SectionTitle,
} from "@/components/kistidhal/common";
export function PlanPage() {
  const { cohortId } = usePrototype();
  const cohort = cohorts.find((c) => c.id === cohortId) ?? cohorts[0];
  const [options, setOptions] = useState(defaultOptions);
  const key = options.map((v) => (v ? "1" : "0")).join("");
  const scenarioId = optionScenarios[key] ?? "baseline";
  const comparison = comparisons[scenarioId];
  const icons = [CalendarClock, CalendarDays, Wallet, ListOrdered, Phone];
  if (!cohort || !comparison) return null;
  return (
    <main className="container-page page-main enter-page">
      <PageHeading
        bn="ফসল মৌসুমভিত্তিক কিস্তি পরিকল্পনা"
        en="Harvest-Aligned Repayment Planner"
        description="Explore predefined repayment-support options, aligned with the farming season."
        badge="ILLUSTRATIVE SIMULATION"
      />
      <div className="panel cohort-detail">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
            <Sprout size={22} />
          </span>
          <Bilingual bn={cohort.bn} en={`${cohort.en} · ${cohort.branch}`} />
        </div>
        <div>
          <span className="bn block text-xs text-muted-foreground">মূল ফসল</span>
          <Bilingual bn={cohort.cropBn} en={cohort.crop} />
        </div>
        <div>
          <span className="bn block text-xs text-muted-foreground">ঋণগ্রহীতা</span>
          <p className="font-semibold">{cohort.borrowers}</p>
        </div>
        <div>
          <span className="bn block text-xs text-muted-foreground">বকেয়া ঋণ</span>
          <p className="font-semibold">{cohort.outstanding}</p>
        </div>
        <RiskChip tier={cohort.tier} />
      </div>
      <div className="grid items-start gap-7 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <SectionTitle
            bn="সহায়তার বিকল্পসমূহ"
            en="Repayment support options"
            icon={<CalendarDays size={18} />}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {repaymentOptions.map((o, i) => {
              const Icon = icons[i] ?? Phone;
              return (
                <div
                  key={o.id}
                  className={`panel option-card ${options[i] ? "enabled" : ""} ${i === 4 ? "sm:col-span-2" : ""}`}
                >
                  <span className="option-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icon size={19} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <label htmlFor={o.id}>
                      <Bilingual bn={o.bn} en={o.en} />
                    </label>
                    <p className="bn mt-4 text-sm leading-7 text-muted-foreground">{o.rationale}</p>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">{o.detail}</p>
                  </div>
                  <div className="flex min-h-11 shrink-0 items-start pt-1">
                    <Switch
                      id={o.id}
                      aria-label={o.en}
                      checked={options[i] ?? false}
                      onCheckedChange={(v) =>
                        setOptions((current) => current.map((old, j) => (i === j ? v : old)))
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-primary/15 bg-secondary/30 p-4">
            <ShieldCheck size={18} className="mt-1 shrink-0 text-primary" />
            <div>
              <p className="bn text-sm font-medium text-primary">
                মানুষের সিদ্ধান্ত, প্রযুক্তির সহায়তা
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                These switches select stored demonstration scenarios. They do not calculate or
                optimize a repayment plan.
              </p>
            </div>
          </div>
        </section>
        <aside className="panel comparison-panel lg:sticky lg:top-32">
          <SectionTitle bn="আগে বনাম পরে" en="Before vs After" />
          <span className="pill mb-3 w-full justify-center bg-moderate-tint py-2 text-banner-foreground">
            SIMULATION — ILLUSTRATIVE ONLY
          </span>
          <p className="mb-5 text-center text-[11px] text-muted-foreground">{comparison.label}</p>
          <div className="grid grid-cols-2 gap-4 border-b pb-3 text-xs text-muted-foreground">
            <span className="bn">আগে · Before</span>
            <span className="bn text-primary">নমুনা পরিবর্তন · Simulated after</span>
          </div>
          <div className="space-y-6 py-5">
            {comparison.rows.map((r) => (
              <div key={r.en}>
                <Bilingual bn={r.bn} en={r.en} />
                <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-stretch gap-2">
                  <span className="flex items-center rounded-lg border bg-background px-2 py-2 text-base font-medium tabular-nums text-muted-foreground">
                    {r.before}
                  </span>
                  <ArrowRight size={14} className="self-center text-muted-foreground" />
                  <span className="flex items-center justify-end rounded-lg border border-primary/25 bg-secondary px-2 py-2 text-right text-base font-semibold tabular-nums text-primary">
                    {r.after}
                  </span>
                </div>
                <div className="mt-2 flex justify-end">
                  <span className="pill comparison-delta">{r.delta}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="rounded-xl border border-moderate/40 bg-moderate-tint p-3 text-xs leading-5 text-banner-foreground">
            All changes are hypothetical recommendations. Actual repayment changes require MFI
            authorization.
          </p>
        </aside>
      </div>
      <div className="mt-8 flex justify-end">
        <RouteButton to="/alert" bn="কৃষকের জন্য সতর্কবার্তা তৈরি করুন" en="Create farmer alert" />
      </div>
    </main>
  );
}
