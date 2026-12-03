import { useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area as RiskArea,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ReferenceArea,
  ReferenceDot,
} from "recharts";
import {
  CloudRain,
  MapPin,
  Flag,
  Info,
  CalendarDays,
  Timer,
  Target,
  CircleX,
  TriangleAlert,
  ChevronDown,
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { areas, timeline, replayConfig, breakdownLabels, type Area } from "@/data/mock";
import {
  Bilingual,
  RiskChip,
  PageHeading,
  RouteButton,
  SectionTitle,
} from "@/components/kistidhal/common";

function CrossingTags({ area }: { area: Area }) {
  return (
    <span className="flex flex-wrap gap-1 text-[10px] font-medium text-muted-foreground">
      <span className="rounded border bg-card px-1.5 py-0.5 tabular-nums">
        {area.crossing ? `Alert ${area.crossing}` : "No crossing"}
      </span>
      {area.control && <span className="rounded border border-dashed px-1.5 py-0.5">Control</span>}
    </span>
  );
}

function AreaTile({
  area,
  day,
  selected,
  onSelect,
}: {
  area: Area;
  day: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const state = area.states[day];
  if (!state) return null;
  return (
    <Button
      variant="ghost"
      className={`risk-tile risk-${state.tier.toLowerCase()} ${selected ? "selected" : ""}`}
      data-control={area.control}
      onClick={onSelect}
      aria-label={`Select ${area.en}`}
      aria-pressed={selected}
    >
      <Bilingual bn={area.bn} en={area.en} />
      <span className="flex w-full flex-wrap items-center justify-between gap-1">
        <span className="score">{state.score}</span>
        <RiskChip tier={state.tier} />
      </span>
      <CrossingTags area={area} />
    </Button>
  );
}
export function ReplayPage() {
  const isMobile = useIsMobile();
  const [day, setDay] = useState(replayConfig.defaultDay);
  const [areaId, setAreaId] = useState(replayConfig.defaultArea);
  const [eventsOpen, setEventsOpen] = useState(false);
  const area = areas.find((a) => a.id === areaId) ?? areas[0];
  if (!area) return null;
  const state = area.states[day];
  if (!state) return null;
  const crossingPoint = area.chart.find((p) => p.day === area.crossing);
  const metrics = [
    { bn: "আগাম সতর্কতার সময়", en: "Lead time (days)", value: replayConfig.leadTime, icon: Timer },
    { bn: "সনাক্ত এলাকা", en: "Areas hit", value: replayConfig.hit, icon: Target },
    { bn: "বাদ পড়া এলাকা", en: "Areas missed", value: replayConfig.missed, icon: CircleX },
    { bn: "ভুল সতর্কতা", en: "False alarms", value: replayConfig.falseAlarms, icon: TriangleAlert },
  ];
  return (
    <main className="container-page page-main enter-page">
      <PageHeading
        bn="ঐতিহাসিক বন্যা পুনরাবৃত্তি"
        en="Historical Flood Replay"
        description="Explore how area-level risk indicators change around the 2022 Sylhet–Sunamganj flood period."
        badge="ILLUSTRATIVE REPLAY"
      />
      <div className="grid items-start gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <section className="panel">
            <SectionTitle
              bn="বন্যার ঘটনা"
              en="Historical event"
              icon={<CalendarDays size={18} />}
            />
            <Button
              variant="ghost"
              className="h-auto w-full justify-between border border-primary/20 bg-secondary/40 px-3 py-3 text-left"
              onClick={() => setEventsOpen((v) => !v)}
              aria-expanded={eventsOpen}
            >
              <span className="flex items-start gap-3">
                <CloudRain size={19} className="mt-1 shrink-0 text-primary" />
                <Bilingual bn={replayConfig.eventBn} en={replayConfig.event} />
              </span>
              <ChevronDown size={16} className="shrink-0 text-primary" />
            </Button>
            {eventsOpen && (
              <div className="mt-3 space-y-2">
                {replayConfig.disabledEvents.map((e) => (
                  <div key={e} title="Coming in the build phase">
                    <Button
                      disabled
                      variant="ghost"
                      className="h-auto w-full justify-start border px-3 py-3"
                    >
                      <span className="text-left">
                        <span className="block text-xs">{e}</span>
                        <span className="block text-[10px] text-muted-foreground">
                          Coming in build phase
                        </span>
                      </span>
                    </Button>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <Info size={12} />
              Predefined scenario, not historical model results
            </p>
          </section>
          <section>
            <SectionTitle
              bn="ক্ষতিগ্রস্ত এলাকার নমুনা"
              en="Affected upazilas"
              icon={<MapPin size={18} />}
            />
            <div className="replay-areas">
              {areas
                .filter((a) => !a.control)
                .map((a) => (
                  <AreaTile
                    key={a.id}
                    area={a}
                    day={day}
                    selected={areaId === a.id}
                    onSelect={() => setAreaId(a.id)}
                  />
                ))}
            </div>
          </section>
          <section>
            <SectionTitle bn="তুলনামূলক এলাকা" en="Control areas · not flooded in this benchmark" />
            <div className="grid grid-cols-2 gap-3">
              {areas
                .filter((a) => a.control)
                .map((a) => (
                  <AreaTile
                    key={a.id}
                    area={a}
                    day={day}
                    selected={areaId === a.id}
                    onSelect={() => setAreaId(a.id)}
                  />
                ))}
            </div>
            <p className="mt-3 text-[10px] leading-5 text-muted-foreground">
              Kurigram briefly crosses the threshold: a visible illustrative false alarm.
            </p>
          </section>
          <section className="panel">
            <div className="mb-3 flex items-center justify-between gap-2">
              <Bilingual bn="সময়রেখা অনুসন্ধান" en="Days relative to the flood peak" />
              <span className="rounded-lg bg-primary px-3 py-1 font-semibold tabular-nums text-primary-foreground">
                {timeline[day]}
              </span>
            </div>
            <div className="replay-stepper">
              <Button
                size="sm"
                variant="outline"
                aria-label="Previous timeline day"
                disabled={day === replayConfig.minIndex}
                onClick={() => setDay((d) => Math.max(replayConfig.minIndex, d - 1))}
              >
                Prev
              </Button>
              <div className="min-w-0 flex-1">
                <input
                  type="range"
                  min={replayConfig.minIndex}
                  max={replayConfig.maxIndex}
                  step="1"
                  value={day}
                  onChange={(e) => setDay(Number(e.target.value))}
                  className="timeline-range"
                  aria-label="Replay timeline"
                  aria-valuetext={timeline[day]}
                />
                <div className="timeline-labels">
                  {timeline.map((d, index) => (
                    <span
                      key={d}
                      style={{ left: `${(index / (timeline.length - 1)) * 100}%` }}
                      className={d === timeline[day] ? "font-semibold text-primary" : ""}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                aria-label="Next timeline day"
                disabled={day === replayConfig.maxIndex}
                onClick={() => setDay((d) => Math.min(replayConfig.maxIndex, d + 1))}
              >
                Next
              </Button>
            </div>
            <p className="mt-4 flex items-center justify-center gap-1.5 border-t pt-3 text-[10px] text-muted-foreground">
              <Flag size={12} className="text-primary" />
              D0 · Flood peak · stored timeline states
            </p>
          </section>
        </div>
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <section className="panel">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-secondary/30 p-4">
              <div className="space-y-2">
                <Bilingual bn={area.bn} en={`${area.en} · ${area.district} district`} />
                <CrossingTags area={area} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Risk score · {state.day}</p>
                <div className="mt-1 flex items-center gap-2">
                  <strong className="text-2xl tabular-nums text-primary">{state.score}</strong>
                  <RiskChip tier={state.tier} />
                </div>
              </div>
            </div>
            <div
              className="h-[220px] w-full sm:h-[280px]"
              role="img"
              aria-label={`${area.en} risk timeline, current score ${state.score}`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={area.chart}
                  margin={{ top: 14, right: 18, bottom: 4, left: 2 }}
                >
                  <defs>
                    <linearGradient id="replay-risk-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.16} />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <ReferenceArea
                    y1={replayConfig.threshold}
                    y2={replayConfig.axisDomain[1]}
                    fill="var(--critical)"
                    fillOpacity={0.055}
                  />
                  <CartesianGrid stroke="var(--border)" strokeDasharray="3 4" vertical={false} />
                  <XAxis
                    dataKey="day"
                    tickMargin={12}
                    tickLine={false}
                    axisLine={false}
                    interval={0}
                    tick={{ fontSize: 10 }}
                  />
                  <YAxis
                    width={28}
                    domain={replayConfig.axisDomain}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    trigger={isMobile ? "click" : "hover"}
                    cursor={false}
                    content={({ active, label }) => {
                      const point = active && area.states.find((entry) => entry.day === label);
                      return point ? (
                        <div className="replay-tooltip">
                          <p className="text-xs text-muted-foreground">
                            {area.en} · {point.day}
                          </p>
                          <div className="mt-2 flex items-center gap-3">
                            <strong className="text-xl tabular-nums">{point.score}</strong>
                            <RiskChip tier={point.tier} />
                          </div>
                        </div>
                      ) : null;
                    }}
                  />
                  <ReferenceArea
                    x1={replayConfig.floodStart}
                    x2={replayConfig.floodEnd}
                    fill="var(--flood)"
                    fillOpacity={0.7}
                  />
                  <ReferenceLine
                    y={replayConfig.threshold}
                    stroke="var(--critical)"
                    strokeDasharray="5 5"
                  />
                  <ReferenceLine
                    x={state.day}
                    stroke="var(--primary)"
                    strokeWidth={1.5}
                    strokeDasharray="2 3"
                  />
                  <RiskArea
                    dataKey="score"
                    type="monotone"
                    stroke="none"
                    fill="url(#replay-risk-fill)"
                    isAnimationActive={false}
                    activeDot={false}
                  />
                  <Line
                    dataKey="score"
                    stroke="var(--primary)"
                    strokeWidth={3}
                    type="monotone"
                    dot={{ r: 3, strokeWidth: 2, fill: "var(--card)" }}
                    activeDot={{ r: 5 }}
                    isAnimationActive={false}
                  />
                  {crossingPoint && (
                    <ReferenceDot
                      x={crossingPoint.day}
                      y={crossingPoint.score}
                      r={6}
                      fill="var(--primary)"
                      stroke="var(--card)"
                      strokeWidth={2}
                    />
                  )}
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <i className="w-4 border-t-2 border-dashed border-critical" />
                Alert threshold {replayConfig.threshold}
              </span>
              <span className="flex items-center gap-1.5">
                <i className="h-3 border-l-2 border-dotted border-primary" />
                Selected day · {state.day}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" />
                {area.crossing ? `Illustrative alert: ${area.crossing}` : "No threshold crossing"}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-3 rounded-sm bg-flood" />
                Flood period · {replayConfig.floodStart}–{replayConfig.floodEnd} · validation
                pending
              </span>
            </div>
          </section>
          <section className="panel">
            <SectionTitle bn="ঝুঁকির উপাদানসমূহ" en="Risk component breakdown" />
            <div className="space-y-4">
              {breakdownLabels.map((label, i) => {
                const value = state.breakdown[i];
                if (!value) return null;
                return (
                  <div key={label.en} className={`risk-${value.tier.toLowerCase()}`}>
                    <div className="mb-1.5 flex items-center justify-between gap-3">
                      <Bilingual
                        bn={label.bn}
                        en={label.en}
                        className="flex-row items-baseline gap-2 max-sm:flex-col"
                      />
                      <span className="text-lg font-semibold tabular-nums">{value.value}</span>
                    </div>
                    <div
                      className="risk-progress"
                      role="meter"
                      aria-label={label.en}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={value.value}
                    >
                      <span style={{ width: `${value.value}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-[10px] text-muted-foreground">
              Stored illustrative components · not computed risk factors
            </p>
          </section>
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {metrics.map((m) => (
              <div
                className="panel replay-metric"
                data-warning={m.en === "False alarms"}
                key={m.en}
              >
                <div className="mb-3 flex items-center justify-between">
                  <m.icon
                    size={16}
                    className={m.en === "False alarms" ? "text-high" : "text-primary"}
                  />
                  <span className="pill bg-background text-muted-foreground text-[8px]">
                    Illustrative
                  </span>
                </div>
                <p className="metric-number mb-1">{m.value}</p>
                <Bilingual bn={m.bn} en={m.en} />
                {m.en === "False alarms" && (
                  <p className="mt-2 text-xs">Kurigram control-area crossing</p>
                )}
              </div>
            ))}
          </section>
          <div className="flex items-start gap-2 text-[11px] leading-5 text-muted-foreground">
            <Info size={15} className="mt-0.5 shrink-0" />
            Dates and affected-area classifications must be verified against official flood records
            before use.
          </div>
          <div className="flex justify-end">
            <RouteButton
              to="/portfolio"
              bn="পোর্টফোলিও ঝুঁকি দেখুন"
              en="See the portfolio at risk"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
