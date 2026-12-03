import { Users, Wallet, Clock, ShieldAlert, ListFilter, Upload, Check, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cohorts, portfolioSummary } from "@/data/mock";
import { usePrototype } from "@/components/kistidhal/state";
import {
  Bilingual,
  RiskChip,
  PageHeading,
  SectionTitle,
  RouteButton,
} from "@/components/kistidhal/common";
export function PortfolioPage() {
  const { cohortId, selectCohort } = usePrototype();
  const icons = [Users, Wallet, Clock, ShieldAlert];
  return (
    <main className="container-page page-main enter-page">
      <PageHeading
        bn="ঋণ পোর্টফোলিও পর্যবেক্ষণ"
        en="Portfolio Exposure & Watchlist"
        description="Explore illustrative borrower cohorts and outstanding exposure across climate-risk areas."
        badge="SYNTHETIC PORTFOLIO"
      />
      <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {portfolioSummary.map((s, i) => {
          const Icon = icons[i] ?? Users;
          return (
            <div className="panel portfolio-kpi tabular-nums" data-accent={i === 3} key={s.en}>
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon size={18} />
                </span>
              </div>
              <p className="metric-number mb-2">{s.value}</p>
              <Bilingual bn={s.bn} en={s.en} />
              <p className="mt-3 text-[10px] text-muted-foreground">{s.detail}</p>
            </div>
          );
        })}
      </section>
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle
            bn="অগ্রাধিকারভিত্তিক ঋণগ্রহীতা গোষ্ঠী"
            en="Ranked cohort watchlist"
            icon={<ListFilter size={19} />}
          />
          <span className="pill border bg-card text-muted-foreground">
            Predefined priority · six cohorts
          </span>
        </div>
        <div className="panel watchlist-desktop overflow-x-auto p-0">
          <table className="watchlist">
            <thead>
              <tr>
                {[
                  "এলাকা / Area",
                  "শাখা / Branch",
                  "ফসল / Crop",
                  "ঋণগ্রহীতা",
                  "ঋণ / Outstanding",
                  "বকেয়া / Overdue",
                  "কিস্তির তারিখ",
                  "ঝুঁকি / Risk",
                  "করণীয় / Action",
                ].map((t) => (
                  <th scope="col" className="bn" key={t}>
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cohorts.map((c) => (
                <tr
                  key={c.id}
                  className={cohortId === c.id ? "selected" : ""}
                  tabIndex={0}
                  role="button"
                  aria-label={`Select ${c.en} cohort`}
                  aria-pressed={cohortId === c.id}
                  onClick={() => selectCohort(c.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectCohort(c.id);
                    }
                  }}
                >
                  <td>
                    <Bilingual bn={c.bn} en={`${c.en}, ${c.district}`} />
                    {cohortId === c.id && (
                      <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-primary/20 bg-card px-2 py-0.5 text-[11px] font-semibold text-primary">
                        <Check size={12} /> Selected
                      </span>
                    )}
                  </td>
                  <td>{c.branch}</td>
                  <td>
                    <Bilingual bn={c.cropBn} en={c.crop} />
                  </td>
                  <td className="font-semibold tabular-nums">{c.borrowers}</td>
                  <td className="whitespace-nowrap font-medium tabular-nums">{c.outstanding}</td>
                  <td className="tabular-nums">{c.overdue}</td>
                  <td className="whitespace-nowrap">{c.due}</td>
                  <td>
                    <RiskChip tier={c.tier} />
                  </td>
                  <td>
                    <Bilingual bn={c.actionBn} en={c.action} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="watchlist-mobile grid gap-4 sm:grid-cols-2">
          {cohorts.map((c) => (
            <button
              type="button"
              key={c.id}
              className="panel cohort-card"
              onClick={() => selectCohort(c.id)}
              aria-label={`Select ${c.en} cohort`}
              aria-pressed={cohortId === c.id}
            >
              <span className="mb-4 flex items-start justify-between gap-2">
                <span>
                  <Bilingual bn={c.bn} en={`${c.en}, ${c.district}`} />
                  <span className="mt-1 block text-xs text-muted-foreground">{c.branch}</span>
                </span>
                <RiskChip tier={c.tier} />
              </span>
              <span className="grid grid-cols-2 gap-x-5 gap-y-4 border-t pt-4">
                {[
                  ["মূল ফসল", c.cropBn],
                  ["ঋণগ্রহীতা", c.borrowers],
                  ["বকেয়া ঋণ", c.outstanding],
                  ["বকেয়া কিস্তি", c.overdue],
                  ["পরের কিস্তি", c.due],
                  ["করণীয়", c.actionBn],
                ].map(([label, value]) => (
                  <span key={label}>
                    <span className="bn block text-[11px] text-muted-foreground">{label}</span>
                    <span className="mt-1 block text-xs font-medium">{value}</span>
                  </span>
                ))}
              </span>
              {cohortId === c.id && (
                <span className="mt-3 flex items-center gap-1 text-[10px] text-primary">
                  <Check size={12} />
                  Selected cohort
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="panel mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin size={14} />
            <span className="bn">নির্বাচিত গোষ্ঠী:</span>
            <span className="font-medium text-primary">
              {cohorts.find((c) => c.id === cohortId)?.bn}
            </span>
          </p>
          <div className="flex flex-wrap gap-3">
            <span title="Coming in the build phase." className="inline-flex">
              <Button
                disabled
                variant="outline"
                className="h-auto border-dashed bg-background disabled:opacity-75"
              >
                <Upload />
                <Bilingual bn="পোর্টফোলিও CSV আপলোড" en="Coming in the build phase" />
              </Button>
            </span>
            <RouteButton
              to="/plan"
              bn="এই গোষ্ঠীর কিস্তি পরিকল্পনা করুন"
              en="Plan repayment for this cohort"
            />
          </div>
        </div>
        <p className="mt-4 text-[11px] text-muted-foreground">
          All records are fictional. Climate-risk tiers indicate area exposure, not borrower
          creditworthiness.
        </p>
      </section>
    </main>
  );
}
