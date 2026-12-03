import {
  ShieldCheck,
  CloudRain,
  Wheat,
  Wallet,
  Clock,
  ChevronRight,
  BellRing,
  Map,
  CalendarCheck,
  ArrowRight,
  Sparkles,
  Leaf,
  Check,
} from "lucide-react";
import { homeData } from "@/data/mock";
import { Bilingual, RiskChip, RouteButton, SectionTitle } from "@/components/kistidhal/common";

function EarlyWarningIllustration() {
  return (
    <div className="hero-visual">
      <div className="hero-chart">
        <div className="mb-5 flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs font-semibold text-primary">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-secondary">
              <Leaf size={15} />
            </span>
            Climate risk, in perspective
          </span>
          <span className="pill bg-background text-muted-foreground">Illustrative</span>
        </div>
        <div className="mb-4 flex items-center justify-between">
          <Bilingual bn="আগে জানুন, পাশে থাকুন" en="An earlier signal. More time to respond." />
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-primary">
            <ShieldCheck size={18} />
          </span>
        </div>
        <svg
          viewBox="0 0 400 260"
          role="img"
          aria-label="Illustrative rising risk line with an alert at D minus 6 before usual detection at D zero"
        >
          <defs>
            <linearGradient id="risk-stroke" x1="0" x2="1">
              <stop offset="0%" stopColor="var(--low)" />
              <stop offset="55%" stopColor="var(--moderate)" />
              <stop offset="100%" stopColor="var(--critical)" />
            </linearGradient>
          </defs>
          <rect x="157" y="15" width="138" height="182" fill="var(--secondary)" opacity=".65" />
          {[45, 145, 195].map((y) => (
            <line key={y} x1="12" x2="385" y1={y} y2={y} stroke="var(--border)" strokeWidth=".8" />
          ))}
          <line x1="12" x2="385" y1="103" y2="103" stroke="var(--critical)" strokeDasharray="5 5" />
          <rect x="10" y="77" width="119" height="22" rx="5" fill="var(--critical-tint)" />
          <text x="17" y="92" className="svg-critical">
            {homeData.thresholdLabel}
          </text>
          <line x1="157" x2="157" y1="15" y2="199" stroke="var(--primary)" strokeDasharray="4 4" />
          <line
            x1="295"
            x2="295"
            y1="15"
            y2="199"
            stroke="var(--muted-foreground)"
            strokeDasharray="4 4"
          />
          <polyline
            points={homeData.heroChartPoints}
            fill="none"
            stroke="url(#risk-stroke)"
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle
            cx="157"
            cy="91"
            r="6"
            fill="var(--primary)"
            stroke="var(--card)"
            strokeWidth="3"
          />
          <circle
            cx="295"
            cy="23"
            r="5"
            fill="var(--critical)"
            stroke="var(--card)"
            strokeWidth="2"
          />
          <rect x="112" y="201" width="90" height="23" rx="6" fill="var(--secondary)" />
          <rect x="234" y="201" width="122" height="23" rx="6" fill="var(--background)" />
          <text x="157" y="217" textAnchor="middle" className="svg-label">
            Alert · {homeData.alert}
          </text>
          <text x="295" y="217" textAnchor="middle">
            Usual detection · {homeData.detection}
          </text>
          <path d="M157 235 H295 M157 230 V240 M295 230 V240" stroke="var(--primary)" fill="none" />
          <text x="226" y="251" textAnchor="middle" className="svg-label">
            More time to respond
          </text>
        </svg>
        <div className="mt-3 flex items-center gap-2 border-t pt-4">
          <RiskChip tier="Low" />
          <RiskChip tier="High" />
          <RiskChip tier="Critical" />
          <span className="ml-auto text-[9px] text-muted-foreground">Area-level risk</span>
        </div>
      </div>
      <div className="hero-note">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
          <BellRing size={19} />
        </span>
        <div>
          <p className="bn text-sm font-semibold text-primary">সতর্কতার শুরু, ক্ষতির আগে</p>
          <p className="text-[10px] text-muted-foreground">
            Earlier awareness, not default prediction.
          </p>
        </div>
        <Check size={14} className="ml-auto shrink-0 text-low" />
      </div>
    </div>
  );
}
export function HomePage() {
  const stepIcons = [CloudRain, Wheat, Wallet, Clock];
  const valueIcons = [BellRing, Map, CalendarCheck];
  return (
    <main className="container-page enter-page">
      <section className="hero">
        <div>
          <div className="eyebrow rounded-full border border-primary/15 bg-secondary/60 px-3 py-1.5">
            <ShieldCheck size={13} /> CLIMATE RESILIENCE · FINANCIAL INCLUSION
          </div>
          <h1>কিস্তিঢাল: জলবায়ু ঝুঁকিতে ঋণ পোর্টফোলিওর সুরক্ষা</h1>
          <p className="max-w-md text-lg leading-7 text-muted-foreground">
            Protect microfinance portfolios from climate shocks, earlier.
          </p>
          <p className="bn mt-5 max-w-md text-sm leading-7 text-muted-foreground">
            জলবায়ুর আগাম সংকেত, এলাকার ঋণ পোর্টফোলিও এবং ফসলের মৌসুম—একসঙ্গে দেখে কৃষকের পাশে
            দাঁড়ানোর পরিকল্পনা করুন।
          </p>
          <div className="hero-actions mt-8 flex flex-wrap items-stretch gap-3">
            <RouteButton
              to="/replay"
              bn="২০২২ সালের বন্যা পুনরায় দেখুন"
              en="Start the 2022 flood replay"
            />
            <RouteButton to="/about" bn="কীভাবে কাজ করে" en="How it works" secondary />
          </div>
          <div className="mt-5 flex items-center gap-2 text-[10px] text-muted-foreground">
            <Sparkles size={13} className="text-primary" />
            Explainable signals. Synthetic data. Human decisions.
          </div>
        </div>
        <EarlyWarningIllustration />
      </section>
      <section className="border-t py-10 md:py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <SectionTitle bn="সমস্যাটি যেভাবে তৈরি হয়" en="How the problem develops" />
          <span className="text-xs text-muted-foreground">
            From climate shock to collection stress
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {homeData.process.map((s, i) => {
            const Icon = stepIcons[i] ?? CloudRain;
            return (
              <div className={`causal-step ${i === 3 ? "bg-background" : ""}`} key={s.en}>
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${i === 3 ? "bg-border/40 text-muted-foreground" : "bg-secondary text-primary"}`}
                  >
                    <Icon size={20} />
                  </span>
                  <span className="text-[10px] text-muted-foreground">0{i + 1}</span>
                </div>
                <Bilingual bn={s.bn} en={s.en} />
                <p className="bn mt-3 text-xs text-muted-foreground">{s.description}</p>
                {i < 3 && <ChevronRight className="causal-arrow" size={20} />}
              </div>
            );
          })}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          <div className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-primary/20 bg-secondary px-3 py-3 text-[11px] font-medium text-primary md:col-span-3">
            <ShieldCheck size={14} />
            KistiDhal detects here <ArrowRight size={14} />
          </div>
          <div className="col-span-2 flex items-center justify-center gap-2 rounded-xl border bg-card px-3 py-3 text-center text-[11px] text-muted-foreground md:col-span-1">
            <Clock size={13} />
            Lender usually notices here
          </div>
        </div>
      </section>
      <section className="border-t py-10 md:py-12">
        <div className="mb-6">
          <SectionTitle
            bn="সঠিক সময়ে, সঠিক সিদ্ধান্ত"
            en="A clearer path from warning to action"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {homeData.values.map((v, i) => {
            const Icon = valueIcons[i] ?? Map;
            return (
              <div className="panel value-card relative flex flex-col items-start gap-4" key={v.en}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Icon size={21} />
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-5 rounded-md border px-2 py-1 font-mono text-[10px] text-muted-foreground"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <Bilingual bn={v.bn} en={v.en} />
                  <p className="bn mt-3 text-[13px] leading-6 text-muted-foreground">
                    {v.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
