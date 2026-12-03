import { useState } from "react";
import {
  SlidersHorizontal,
  Database,
  ShieldAlert,
  Info,
  ShieldCheck,
  Users,
  CircleX,
  History,
  MapPin,
  CloudRain,
  Landmark,
  FileCheck,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { scoringFormula, riskRanges, sources, licenseStatus, limitations } from "@/data/mock";
import { Bilingual, RiskChip, PageHeading, SectionTitle } from "@/components/kistidhal/common";
export function AboutPage() {
  const [tab, setTab] = useState("scoring");
  const tabs = [
    { id: "scoring", bn: "স্কোর পদ্ধতি", en: "Scoring", icon: SlidersHorizontal },
    { id: "sources", bn: "তথ্যের উৎস", en: "Data sources", icon: Database },
    { id: "limitations", bn: "সীমাবদ্ধতা", en: "Limitations", icon: ShieldAlert },
  ];
  const icons = [Users, ShieldCheck, CircleX, History, MapPin, CloudRain, Landmark, FileCheck];
  return (
    <main className="container-page page-main enter-page">
      <PageHeading
        bn="কীভাবে কাজ করে"
        en="How KistiDhal Works"
        description="An explainable concept. Transparent assumptions. Responsible decisions."
        badge="CONCEPT DOCUMENTATION"
      />
      <div
        className="segmented mb-8 flex w-fit max-w-full"
        role="tablist"
        aria-label="Documentation topics"
      >
        {tabs.map((t) => (
          <Button
            key={t.id}
            variant="ghost"
            role="tab"
            id={`tab-${t.id}`}
            aria-controls={`panel-${t.id}`}
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className="gap-2 px-3 sm:px-5"
          >
            <t.icon size={16} className="hidden sm:block" />
            <Bilingual bn={t.bn} en={t.en} />
          </Button>
        ))}
      </div>
      <section role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "scoring" && (
          <div className="grid items-start gap-6 lg:grid-cols-3">
            <div className="panel lg:col-span-2">
              <SectionTitle
                bn="ঝুঁকি স্কোর কীভাবে তৈরি হয়"
                en="How the risk score works"
                icon={<SlidersHorizontal size={19} />}
              />
              <p className="mb-5 text-sm leading-7 text-muted-foreground">
                The proposed score combines four climate and crop-calendar indicators. The formula
                below is documentation only; it is not executed in this prototype.
              </p>
              <pre className="formula">{scoringFormula}</pre>
              <ul
                aria-label="Documented indicator weights"
                className="mt-4 grid gap-2 sm:grid-cols-2"
              >
                {Array.from(
                  scoringFormula.matchAll(/(0\.\d+) \u00d7 ([^\n]+)/g),
                  ([, weight, indicator]) => {
                    const percentage = Math.round(Number(weight) * 100) + "%";
                    return (
                      <li
                        key={indicator}
                        className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 rounded-lg border px-3 py-2 text-xs"
                      >
                        <span className="first-letter:uppercase">{indicator}</span>
                        <strong className="tabular-nums text-primary">{percentage}</strong>
                        <span
                          aria-hidden="true"
                          className="col-span-2 h-1.5 overflow-hidden rounded-full bg-secondary"
                        >
                          <span
                            className="block h-full rounded-full bg-primary"
                            style={{ width: percentage }}
                          />
                        </span>
                      </li>
                    );
                  },
                )}
              </ul>
              <div className="mt-6 flex items-start gap-3 rounded-xl border bg-secondary/30 p-4">
                <ShieldCheck size={21} className="mt-1 shrink-0 text-primary" />
                <div>
                  <Bilingual
                    bn="এলাকার ঝুঁকি, ব্যক্তির নয়"
                    en="Area-level exposure, not individual credit scoring"
                  />
                  <p className="mt-2 text-xs leading-6 text-muted-foreground">
                    The score represents an illustrative area-level climate-risk indicator, not a
                    probability of individual borrower default.
                  </p>
                </div>
              </div>
            </div>
            <aside className="panel">
              <SectionTitle bn="ঝুঁকির স্তর" en="Risk tiers & thresholds" />
              <div className="space-y-4">
                {riskRanges.map((r) => (
                  <div className={`tier-range risk-${r.tier.toLowerCase()}`} key={r.tier}>
                    <RiskChip tier={r.tier} />
                    <span className="text-sm font-medium tabular-nums">{r.range}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-muted-foreground">
                <Info size={14} className="mt-1 shrink-0" />
                Thresholds will be configurable in the full product.
              </p>
            </aside>
          </div>
        )}
        {tab === "sources" && (
          <div className="panel">
            <SectionTitle bn="তথ্যের উৎস" en="Planned data sources" icon={<Database size={19} />} />
            <p className="mb-5 text-xs leading-6 text-muted-foreground">
              These sources are planned, not connected. Availability, resolution, release timing and
              commercial rights require independent verification.
            </p>
            <div
              className="source-scroll"
              role="region"
              aria-label="Planned data sources"
              tabIndex={0}
            >
              <table className="source-table">
                <thead>
                  <tr>
                    {[
                      "Source",
                      "What it provides",
                      "Resolution",
                      "Update frequency",
                      "License",
                      "Status",
                    ].map((t) => (
                      <th scope="col" key={t}>
                        {t}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sources.map((s) => (
                    <tr key={s.name}>
                      <td className="font-semibold text-primary">{s.name}</td>
                      <td>{s.provides}</td>
                      <td>{s.resolution}</td>
                      <td>{s.frequency}</td>
                      <td className="text-muted-foreground">{licenseStatus}</td>
                      <td>
                        <span className="pill border border-primary/15 bg-secondary text-primary">
                          Planned
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {tab === "limitations" && (
          <div>
            <SectionTitle
              bn="সীমাবদ্ধতা ও দায়িত্বশীল ব্যবহার"
              en="Limitations and responsible use"
              icon={<BookOpen size={19} />}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {limitations.map((l, i) => {
                const Icon = icons[i] ?? Info;
                return (
                  <div className="panel flex items-start gap-5" key={l.en}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-secondary text-primary">
                      <Icon size={19} />
                    </span>
                    <div>
                      <Bilingual bn={l.bn} en={l.en} />
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        {l.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
      <div className="mt-8 flex items-start gap-3 border-t pt-5 text-xs leading-6 text-muted-foreground">
        <ShieldCheck size={18} className="mt-1 shrink-0 text-primary" />
        <p>
          This Round 1 mockup uses only predefined, synthetic values. No backend, authentication,
          database, APIs, forecasting, optimization or AI/ML logic is implemented.
        </p>
      </div>
    </main>
  );
}
