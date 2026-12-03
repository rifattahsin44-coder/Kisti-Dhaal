import { describe, expect, it } from "vitest";
import {
  alerts,
  areas,
  timeline,
  replayConfig,
  riskRanges,
  cohorts,
  defaultOptions,
  optionScenarios,
  comparisons,
  scoringFormula,
} from "@/data/mock";
describe("Round 1 predefined demonstration rules", () => {
  it("uses exactly the nine requested timeline positions", () => {
    expect(timeline).toEqual(["D−14", "D−10", "D−8", "D−6", "D−4", "D−2", "D0", "D+3", "D+6"]);
    for (const area of areas) {
      expect(area.states.map((s) => s.day)).toEqual(timeline);
      expect(area.chart).toEqual(area.states.map((s) => ({ day: s.day, score: s.score })));
    }
  });
  it("uses the specified risk tiers and 60-point alert threshold", () => {
    expect(replayConfig.threshold).toBe(60);
    expect(riskRanges).toEqual([
      { tier: "Low", range: "0–39" },
      { tier: "Moderate", range: "40–59" },
      { tier: "High", range: "60–79" },
      { tier: "Critical", range: "80–100" },
    ]);
    for (const area of areas)
      for (const s of area.states) {
        expect(s.tier).toBe(
          s.score < 40 ? "Low" : s.score < 60 ? "Moderate" : s.score < 80 ? "High" : "Critical",
        );
      }
  });
  it("includes a brief false alarm in a control area", () => {
    const control = areas.find((a) => a.id === "kurigram");
    expect(control?.control).toBe(true);
    expect(control?.states.filter((s) => s.score >= 60)).toHaveLength(1);
    expect(control?.states[3]?.score).toBe(62);
    expect(replayConfig.falseAlarms).toBe("1");
  });
  it("has six fictional cohorts and defaults to the first cohort", () => {
    expect(cohorts).toHaveLength(6);
    expect(cohorts[0]?.areaId).toBe("sunamganj");
    expect(new Set(cohorts.map((c) => c.district))).toEqual(
      new Set(["Sunamganj", "Sylhet", "Mymensingh", "Kurigram"]),
    );
  });
  it("maps every five-switch combination to a stored comparison, not a calculation", () => {
    expect(Object.keys(optionScenarios)).toHaveLength(32);
    for (const name of Object.values(optionScenarios)) expect(comparisons[name]).toBeDefined();
    expect(optionScenarios[defaultOptions.map((v) => (v ? "1" : "0")).join("")]).toBe("combined");
    expect(comparisons["baseline"]?.rows[2]?.after).toBe("৳ 0");
  });
  it("preserves the required exact default Bangla message", () => {
    expect(alerts[0]?.message).toBe(
      "আপনার এলাকায় (সুনামগঞ্জ সদর) বন্যা ও অতিবৃষ্টির উচ্চ ঝুঁকি রয়েছে। কিস্তি পরিশোধে সহায়তার জন্য আপনার শাখা কর্মকর্তার সঙ্গে যোগাযোগ করুন। পরবর্তী কিস্তির তারিখ: ১৫ ডিসেম্বর (নমুনা)।",
    );
    expect(alerts).toHaveLength(3);
    expect(alerts.map((a) => a.areaId)).toEqual(["sunamganj", "kanaighat", "mymensingh"]);
  });
  it("documents the requested formula without executing it", () => {
    expect(scoringFormula).toBe(
      "Risk = 0.35 × rainfall anomaly\n     + 0.25 × forecast rainfall\n     + 0.20 × flood/heat indicator\n     + 0.20 × crop-calendar exposure",
    );
  });
});
