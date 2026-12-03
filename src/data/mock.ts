export type RiskTier = "Low" | "Moderate" | "High" | "Critical";
export interface RiskState {
  day: string;
  score: number;
  tier: RiskTier;
  breakdown: { value: number; tier: RiskTier }[];
}
export interface Area {
  id: string;
  bn: string;
  en: string;
  district: string;
  control: boolean;
  crossing: string | null;
  states: RiskState[];
  chart: { day: string; score: number }[];
}
export const timeline = ["D−14", "D−10", "D−8", "D−6", "D−4", "D−2", "D0", "D+3", "D+6"];
export const replayConfig = {
  defaultDay: 3,
  defaultArea: "sunamganj",
  maxIndex: 8,
  minIndex: 0,
  threshold: 60,
  axisDomain: [0, 100] as [number, number],
  floodStart: "D0",
  floodEnd: "D+3",
  leadTime: "6",
  hit: "5",
  missed: "0",
  falseAlarms: "1",
  event: "2022 Sylhet–Sunamganj flood · May–June",
  eventBn: "২০২২ সিলেট–সুনামগঞ্জ বন্যা",
  disabledEvents: ["2017 Haor flash flood", "2024 Eastern Bangladesh floods"],
};
export const breakdownLabels = [
  { bn: "বৃষ্টিপাতের অস্বাভাবিকতা", en: "Rainfall anomaly" },
  { bn: "পূর্বাভাসে বৃষ্টিপাত", en: "Forecast rainfall" },
  { bn: "বন্যা / তাপপ্রবাহ", en: "Flood / heat indicator" },
  { bn: "ফসল মৌসুমের ঝুঁকি", en: "Crop-calendar exposure" },
];
export const areas: Area[] = [
  {
    id: "sunamganj",
    bn: "সুনামগঞ্জ সদর",
    en: "Sunamganj Sadar",
    district: "Sunamganj",
    control: false,
    crossing: "D−6",
    states: [
      {
        day: "D−14",
        score: 24,
        tier: "Low",
        breakdown: [
          {
            value: 31,
            tier: "Low",
          },
          {
            value: 27,
            tier: "Low",
          },
          {
            value: 20,
            tier: "Low",
          },
          {
            value: 16,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−10",
        score: 36,
        tier: "Low",
        breakdown: [
          {
            value: 43,
            tier: "Moderate",
          },
          {
            value: 39,
            tier: "Low",
          },
          {
            value: 32,
            tier: "Low",
          },
          {
            value: 28,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−8",
        score: 48,
        tier: "Moderate",
        breakdown: [
          {
            value: 55,
            tier: "Moderate",
          },
          {
            value: 51,
            tier: "Moderate",
          },
          {
            value: 44,
            tier: "Moderate",
          },
          {
            value: 40,
            tier: "Moderate",
          },
        ],
      },
      {
        day: "D−6",
        score: 64,
        tier: "High",
        breakdown: [
          {
            value: 71,
            tier: "High",
          },
          {
            value: 67,
            tier: "High",
          },
          {
            value: 60,
            tier: "High",
          },
          {
            value: 56,
            tier: "Moderate",
          },
        ],
      },
      {
        day: "D−4",
        score: 76,
        tier: "High",
        breakdown: [
          {
            value: 83,
            tier: "Critical",
          },
          {
            value: 79,
            tier: "High",
          },
          {
            value: 72,
            tier: "High",
          },
          {
            value: 68,
            tier: "High",
          },
        ],
      },
      {
        day: "D−2",
        score: 87,
        tier: "Critical",
        breakdown: [
          {
            value: 94,
            tier: "Critical",
          },
          {
            value: 90,
            tier: "Critical",
          },
          {
            value: 83,
            tier: "Critical",
          },
          {
            value: 79,
            tier: "High",
          },
        ],
      },
      {
        day: "D0",
        score: 94,
        tier: "Critical",
        breakdown: [
          {
            value: 100,
            tier: "Critical",
          },
          {
            value: 97,
            tier: "Critical",
          },
          {
            value: 90,
            tier: "Critical",
          },
          {
            value: 86,
            tier: "Critical",
          },
        ],
      },
      {
        day: "D+3",
        score: 88,
        tier: "Critical",
        breakdown: [
          {
            value: 95,
            tier: "Critical",
          },
          {
            value: 91,
            tier: "Critical",
          },
          {
            value: 84,
            tier: "Critical",
          },
          {
            value: 80,
            tier: "Critical",
          },
        ],
      },
      {
        day: "D+6",
        score: 72,
        tier: "High",
        breakdown: [
          {
            value: 79,
            tier: "High",
          },
          {
            value: 75,
            tier: "High",
          },
          {
            value: 68,
            tier: "High",
          },
          {
            value: 64,
            tier: "High",
          },
        ],
      },
    ],
    chart: [
      {
        day: "D−14",
        score: 24,
      },
      {
        day: "D−10",
        score: 36,
      },
      {
        day: "D−8",
        score: 48,
      },
      {
        day: "D−6",
        score: 64,
      },
      {
        day: "D−4",
        score: 76,
      },
      {
        day: "D−2",
        score: 87,
      },
      {
        day: "D0",
        score: 94,
      },
      {
        day: "D+3",
        score: 88,
      },
      {
        day: "D+6",
        score: 72,
      },
    ],
  },
  {
    id: "sulla",
    bn: "সুল্লা",
    en: "Sulla",
    district: "Sunamganj",
    control: false,
    crossing: "D−8",
    states: [
      {
        day: "D−14",
        score: 20,
        tier: "Low",
        breakdown: [
          {
            value: 27,
            tier: "Low",
          },
          {
            value: 23,
            tier: "Low",
          },
          {
            value: 16,
            tier: "Low",
          },
          {
            value: 12,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−10",
        score: 34,
        tier: "Low",
        breakdown: [
          {
            value: 41,
            tier: "Moderate",
          },
          {
            value: 37,
            tier: "Low",
          },
          {
            value: 30,
            tier: "Low",
          },
          {
            value: 26,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−8",
        score: 61,
        tier: "High",
        breakdown: [
          {
            value: 68,
            tier: "High",
          },
          {
            value: 64,
            tier: "High",
          },
          {
            value: 57,
            tier: "Moderate",
          },
          {
            value: 53,
            tier: "Moderate",
          },
        ],
      },
      {
        day: "D−6",
        score: 70,
        tier: "High",
        breakdown: [
          {
            value: 77,
            tier: "High",
          },
          {
            value: 73,
            tier: "High",
          },
          {
            value: 66,
            tier: "High",
          },
          {
            value: 62,
            tier: "High",
          },
        ],
      },
      {
        day: "D−4",
        score: 82,
        tier: "Critical",
        breakdown: [
          {
            value: 89,
            tier: "Critical",
          },
          {
            value: 85,
            tier: "Critical",
          },
          {
            value: 78,
            tier: "High",
          },
          {
            value: 74,
            tier: "High",
          },
        ],
      },
      {
        day: "D−2",
        score: 91,
        tier: "Critical",
        breakdown: [
          {
            value: 98,
            tier: "Critical",
          },
          {
            value: 94,
            tier: "Critical",
          },
          {
            value: 87,
            tier: "Critical",
          },
          {
            value: 83,
            tier: "Critical",
          },
        ],
      },
      {
        day: "D0",
        score: 96,
        tier: "Critical",
        breakdown: [
          {
            value: 100,
            tier: "Critical",
          },
          {
            value: 99,
            tier: "Critical",
          },
          {
            value: 92,
            tier: "Critical",
          },
          {
            value: 88,
            tier: "Critical",
          },
        ],
      },
      {
        day: "D+3",
        score: 89,
        tier: "Critical",
        breakdown: [
          {
            value: 96,
            tier: "Critical",
          },
          {
            value: 92,
            tier: "Critical",
          },
          {
            value: 85,
            tier: "Critical",
          },
          {
            value: 81,
            tier: "Critical",
          },
        ],
      },
      {
        day: "D+6",
        score: 75,
        tier: "High",
        breakdown: [
          {
            value: 82,
            tier: "Critical",
          },
          {
            value: 78,
            tier: "High",
          },
          {
            value: 71,
            tier: "High",
          },
          {
            value: 67,
            tier: "High",
          },
        ],
      },
    ],
    chart: [
      {
        day: "D−14",
        score: 20,
      },
      {
        day: "D−10",
        score: 34,
      },
      {
        day: "D−8",
        score: 61,
      },
      {
        day: "D−6",
        score: 70,
      },
      {
        day: "D−4",
        score: 82,
      },
      {
        day: "D−2",
        score: 91,
      },
      {
        day: "D0",
        score: 96,
      },
      {
        day: "D+3",
        score: 89,
      },
      {
        day: "D+6",
        score: 75,
      },
    ],
  },
  {
    id: "companiganj",
    bn: "কোম্পানীগঞ্জ",
    en: "Companiganj",
    district: "Sylhet",
    control: false,
    crossing: "D−4",
    states: [
      {
        day: "D−14",
        score: 18,
        tier: "Low",
        breakdown: [
          {
            value: 25,
            tier: "Low",
          },
          {
            value: 21,
            tier: "Low",
          },
          {
            value: 14,
            tier: "Low",
          },
          {
            value: 10,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−10",
        score: 28,
        tier: "Low",
        breakdown: [
          {
            value: 35,
            tier: "Low",
          },
          {
            value: 31,
            tier: "Low",
          },
          {
            value: 24,
            tier: "Low",
          },
          {
            value: 20,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−8",
        score: 40,
        tier: "Moderate",
        breakdown: [
          {
            value: 47,
            tier: "Moderate",
          },
          {
            value: 43,
            tier: "Moderate",
          },
          {
            value: 36,
            tier: "Low",
          },
          {
            value: 32,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−6",
        score: 58,
        tier: "Moderate",
        breakdown: [
          {
            value: 65,
            tier: "High",
          },
          {
            value: 61,
            tier: "High",
          },
          {
            value: 54,
            tier: "Moderate",
          },
          {
            value: 50,
            tier: "Moderate",
          },
        ],
      },
      {
        day: "D−4",
        score: 72,
        tier: "High",
        breakdown: [
          {
            value: 79,
            tier: "High",
          },
          {
            value: 75,
            tier: "High",
          },
          {
            value: 68,
            tier: "High",
          },
          {
            value: 64,
            tier: "High",
          },
        ],
      },
      {
        day: "D−2",
        score: 85,
        tier: "Critical",
        breakdown: [
          {
            value: 92,
            tier: "Critical",
          },
          {
            value: 88,
            tier: "Critical",
          },
          {
            value: 81,
            tier: "Critical",
          },
          {
            value: 77,
            tier: "High",
          },
        ],
      },
      {
        day: "D0",
        score: 92,
        tier: "Critical",
        breakdown: [
          {
            value: 99,
            tier: "Critical",
          },
          {
            value: 95,
            tier: "Critical",
          },
          {
            value: 88,
            tier: "Critical",
          },
          {
            value: 84,
            tier: "Critical",
          },
        ],
      },
      {
        day: "D+3",
        score: 83,
        tier: "Critical",
        breakdown: [
          {
            value: 90,
            tier: "Critical",
          },
          {
            value: 86,
            tier: "Critical",
          },
          {
            value: 79,
            tier: "High",
          },
          {
            value: 75,
            tier: "High",
          },
        ],
      },
      {
        day: "D+6",
        score: 68,
        tier: "High",
        breakdown: [
          {
            value: 75,
            tier: "High",
          },
          {
            value: 71,
            tier: "High",
          },
          {
            value: 64,
            tier: "High",
          },
          {
            value: 60,
            tier: "High",
          },
        ],
      },
    ],
    chart: [
      {
        day: "D−14",
        score: 18,
      },
      {
        day: "D−10",
        score: 28,
      },
      {
        day: "D−8",
        score: 40,
      },
      {
        day: "D−6",
        score: 58,
      },
      {
        day: "D−4",
        score: 72,
      },
      {
        day: "D−2",
        score: 85,
      },
      {
        day: "D0",
        score: 92,
      },
      {
        day: "D+3",
        score: 83,
      },
      {
        day: "D+6",
        score: 68,
      },
    ],
  },
  {
    id: "kanaighat",
    bn: "কানাইঘাট",
    en: "Kanaighat",
    district: "Sylhet",
    control: false,
    crossing: "D−6",
    states: [
      {
        day: "D−14",
        score: 22,
        tier: "Low",
        breakdown: [
          {
            value: 29,
            tier: "Low",
          },
          {
            value: 25,
            tier: "Low",
          },
          {
            value: 18,
            tier: "Low",
          },
          {
            value: 14,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−10",
        score: 33,
        tier: "Low",
        breakdown: [
          {
            value: 40,
            tier: "Moderate",
          },
          {
            value: 36,
            tier: "Low",
          },
          {
            value: 29,
            tier: "Low",
          },
          {
            value: 25,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−8",
        score: 46,
        tier: "Moderate",
        breakdown: [
          {
            value: 53,
            tier: "Moderate",
          },
          {
            value: 49,
            tier: "Moderate",
          },
          {
            value: 42,
            tier: "Moderate",
          },
          {
            value: 38,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−6",
        score: 63,
        tier: "High",
        breakdown: [
          {
            value: 70,
            tier: "High",
          },
          {
            value: 66,
            tier: "High",
          },
          {
            value: 59,
            tier: "Moderate",
          },
          {
            value: 55,
            tier: "Moderate",
          },
        ],
      },
      {
        day: "D−4",
        score: 74,
        tier: "High",
        breakdown: [
          {
            value: 81,
            tier: "Critical",
          },
          {
            value: 77,
            tier: "High",
          },
          {
            value: 70,
            tier: "High",
          },
          {
            value: 66,
            tier: "High",
          },
        ],
      },
      {
        day: "D−2",
        score: 83,
        tier: "Critical",
        breakdown: [
          {
            value: 90,
            tier: "Critical",
          },
          {
            value: 86,
            tier: "Critical",
          },
          {
            value: 79,
            tier: "High",
          },
          {
            value: 75,
            tier: "High",
          },
        ],
      },
      {
        day: "D0",
        score: 90,
        tier: "Critical",
        breakdown: [
          {
            value: 97,
            tier: "Critical",
          },
          {
            value: 93,
            tier: "Critical",
          },
          {
            value: 86,
            tier: "Critical",
          },
          {
            value: 82,
            tier: "Critical",
          },
        ],
      },
      {
        day: "D+3",
        score: 81,
        tier: "Critical",
        breakdown: [
          {
            value: 88,
            tier: "Critical",
          },
          {
            value: 84,
            tier: "Critical",
          },
          {
            value: 77,
            tier: "High",
          },
          {
            value: 73,
            tier: "High",
          },
        ],
      },
      {
        day: "D+6",
        score: 66,
        tier: "High",
        breakdown: [
          {
            value: 73,
            tier: "High",
          },
          {
            value: 69,
            tier: "High",
          },
          {
            value: 62,
            tier: "High",
          },
          {
            value: 58,
            tier: "Moderate",
          },
        ],
      },
    ],
    chart: [
      {
        day: "D−14",
        score: 22,
      },
      {
        day: "D−10",
        score: 33,
      },
      {
        day: "D−8",
        score: 46,
      },
      {
        day: "D−6",
        score: 63,
      },
      {
        day: "D−4",
        score: 74,
      },
      {
        day: "D−2",
        score: 83,
      },
      {
        day: "D0",
        score: 90,
      },
      {
        day: "D+3",
        score: 81,
      },
      {
        day: "D+6",
        score: 66,
      },
    ],
  },
  {
    id: "jaintiapur",
    bn: "জৈন্তাপুর",
    en: "Jaintiapur",
    district: "Sylhet",
    control: false,
    crossing: "D−4",
    states: [
      {
        day: "D−14",
        score: 16,
        tier: "Low",
        breakdown: [
          {
            value: 23,
            tier: "Low",
          },
          {
            value: 19,
            tier: "Low",
          },
          {
            value: 12,
            tier: "Low",
          },
          {
            value: 8,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−10",
        score: 26,
        tier: "Low",
        breakdown: [
          {
            value: 33,
            tier: "Low",
          },
          {
            value: 29,
            tier: "Low",
          },
          {
            value: 22,
            tier: "Low",
          },
          {
            value: 18,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−8",
        score: 38,
        tier: "Low",
        breakdown: [
          {
            value: 45,
            tier: "Moderate",
          },
          {
            value: 41,
            tier: "Moderate",
          },
          {
            value: 34,
            tier: "Low",
          },
          {
            value: 30,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−6",
        score: 54,
        tier: "Moderate",
        breakdown: [
          {
            value: 61,
            tier: "High",
          },
          {
            value: 57,
            tier: "Moderate",
          },
          {
            value: 50,
            tier: "Moderate",
          },
          {
            value: 46,
            tier: "Moderate",
          },
        ],
      },
      {
        day: "D−4",
        score: 67,
        tier: "High",
        breakdown: [
          {
            value: 74,
            tier: "High",
          },
          {
            value: 70,
            tier: "High",
          },
          {
            value: 63,
            tier: "High",
          },
          {
            value: 59,
            tier: "Moderate",
          },
        ],
      },
      {
        day: "D−2",
        score: 79,
        tier: "High",
        breakdown: [
          {
            value: 86,
            tier: "Critical",
          },
          {
            value: 82,
            tier: "Critical",
          },
          {
            value: 75,
            tier: "High",
          },
          {
            value: 71,
            tier: "High",
          },
        ],
      },
      {
        day: "D0",
        score: 87,
        tier: "Critical",
        breakdown: [
          {
            value: 94,
            tier: "Critical",
          },
          {
            value: 90,
            tier: "Critical",
          },
          {
            value: 83,
            tier: "Critical",
          },
          {
            value: 79,
            tier: "High",
          },
        ],
      },
      {
        day: "D+3",
        score: 76,
        tier: "High",
        breakdown: [
          {
            value: 83,
            tier: "Critical",
          },
          {
            value: 79,
            tier: "High",
          },
          {
            value: 72,
            tier: "High",
          },
          {
            value: 68,
            tier: "High",
          },
        ],
      },
      {
        day: "D+6",
        score: 61,
        tier: "High",
        breakdown: [
          {
            value: 68,
            tier: "High",
          },
          {
            value: 64,
            tier: "High",
          },
          {
            value: 57,
            tier: "Moderate",
          },
          {
            value: 53,
            tier: "Moderate",
          },
        ],
      },
    ],
    chart: [
      {
        day: "D−14",
        score: 16,
      },
      {
        day: "D−10",
        score: 26,
      },
      {
        day: "D−8",
        score: 38,
      },
      {
        day: "D−6",
        score: 54,
      },
      {
        day: "D−4",
        score: 67,
      },
      {
        day: "D−2",
        score: 79,
      },
      {
        day: "D0",
        score: 87,
      },
      {
        day: "D+3",
        score: 76,
      },
      {
        day: "D+6",
        score: 61,
      },
    ],
  },
  {
    id: "mymensingh",
    bn: "ময়মনসিংহ সদর",
    en: "Mymensingh Sadar",
    district: "Mymensingh",
    control: true,
    crossing: null,
    states: [
      {
        day: "D−14",
        score: 15,
        tier: "Low",
        breakdown: [
          {
            value: 22,
            tier: "Low",
          },
          {
            value: 18,
            tier: "Low",
          },
          {
            value: 11,
            tier: "Low",
          },
          {
            value: 7,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−10",
        score: 18,
        tier: "Low",
        breakdown: [
          {
            value: 25,
            tier: "Low",
          },
          {
            value: 21,
            tier: "Low",
          },
          {
            value: 14,
            tier: "Low",
          },
          {
            value: 10,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−8",
        score: 22,
        tier: "Low",
        breakdown: [
          {
            value: 29,
            tier: "Low",
          },
          {
            value: 25,
            tier: "Low",
          },
          {
            value: 18,
            tier: "Low",
          },
          {
            value: 14,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−6",
        score: 28,
        tier: "Low",
        breakdown: [
          {
            value: 35,
            tier: "Low",
          },
          {
            value: 31,
            tier: "Low",
          },
          {
            value: 24,
            tier: "Low",
          },
          {
            value: 20,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−4",
        score: 31,
        tier: "Low",
        breakdown: [
          {
            value: 38,
            tier: "Low",
          },
          {
            value: 34,
            tier: "Low",
          },
          {
            value: 27,
            tier: "Low",
          },
          {
            value: 23,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−2",
        score: 27,
        tier: "Low",
        breakdown: [
          {
            value: 34,
            tier: "Low",
          },
          {
            value: 30,
            tier: "Low",
          },
          {
            value: 23,
            tier: "Low",
          },
          {
            value: 19,
            tier: "Low",
          },
        ],
      },
      {
        day: "D0",
        score: 24,
        tier: "Low",
        breakdown: [
          {
            value: 31,
            tier: "Low",
          },
          {
            value: 27,
            tier: "Low",
          },
          {
            value: 20,
            tier: "Low",
          },
          {
            value: 16,
            tier: "Low",
          },
        ],
      },
      {
        day: "D+3",
        score: 21,
        tier: "Low",
        breakdown: [
          {
            value: 28,
            tier: "Low",
          },
          {
            value: 24,
            tier: "Low",
          },
          {
            value: 17,
            tier: "Low",
          },
          {
            value: 13,
            tier: "Low",
          },
        ],
      },
      {
        day: "D+6",
        score: 18,
        tier: "Low",
        breakdown: [
          {
            value: 25,
            tier: "Low",
          },
          {
            value: 21,
            tier: "Low",
          },
          {
            value: 14,
            tier: "Low",
          },
          {
            value: 10,
            tier: "Low",
          },
        ],
      },
    ],
    chart: [
      {
        day: "D−14",
        score: 15,
      },
      {
        day: "D−10",
        score: 18,
      },
      {
        day: "D−8",
        score: 22,
      },
      {
        day: "D−6",
        score: 28,
      },
      {
        day: "D−4",
        score: 31,
      },
      {
        day: "D−2",
        score: 27,
      },
      {
        day: "D0",
        score: 24,
      },
      {
        day: "D+3",
        score: 21,
      },
      {
        day: "D+6",
        score: 18,
      },
    ],
  },
  {
    id: "kurigram",
    bn: "কুড়িগ্রাম সদর",
    en: "Kurigram Sadar",
    district: "Kurigram",
    control: true,
    crossing: "D−6",
    states: [
      {
        day: "D−14",
        score: 21,
        tier: "Low",
        breakdown: [
          {
            value: 28,
            tier: "Low",
          },
          {
            value: 24,
            tier: "Low",
          },
          {
            value: 17,
            tier: "Low",
          },
          {
            value: 13,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−10",
        score: 29,
        tier: "Low",
        breakdown: [
          {
            value: 36,
            tier: "Low",
          },
          {
            value: 32,
            tier: "Low",
          },
          {
            value: 25,
            tier: "Low",
          },
          {
            value: 21,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−8",
        score: 44,
        tier: "Moderate",
        breakdown: [
          {
            value: 51,
            tier: "Moderate",
          },
          {
            value: 47,
            tier: "Moderate",
          },
          {
            value: 40,
            tier: "Moderate",
          },
          {
            value: 36,
            tier: "Low",
          },
        ],
      },
      {
        day: "D−6",
        score: 62,
        tier: "High",
        breakdown: [
          {
            value: 69,
            tier: "High",
          },
          {
            value: 65,
            tier: "High",
          },
          {
            value: 58,
            tier: "Moderate",
          },
          {
            value: 54,
            tier: "Moderate",
          },
        ],
      },
      {
        day: "D−4",
        score: 48,
        tier: "Moderate",
        breakdown: [
          {
            value: 55,
            tier: "Moderate",
          },
          {
            value: 51,
            tier: "Moderate",
          },
          {
            value: 44,
            tier: "Moderate",
          },
          {
            value: 40,
            tier: "Moderate",
          },
        ],
      },
      {
        day: "D−2",
        score: 35,
        tier: "Low",
        breakdown: [
          {
            value: 42,
            tier: "Moderate",
          },
          {
            value: 38,
            tier: "Low",
          },
          {
            value: 31,
            tier: "Low",
          },
          {
            value: 27,
            tier: "Low",
          },
        ],
      },
      {
        day: "D0",
        score: 29,
        tier: "Low",
        breakdown: [
          {
            value: 36,
            tier: "Low",
          },
          {
            value: 32,
            tier: "Low",
          },
          {
            value: 25,
            tier: "Low",
          },
          {
            value: 21,
            tier: "Low",
          },
        ],
      },
      {
        day: "D+3",
        score: 26,
        tier: "Low",
        breakdown: [
          {
            value: 33,
            tier: "Low",
          },
          {
            value: 29,
            tier: "Low",
          },
          {
            value: 22,
            tier: "Low",
          },
          {
            value: 18,
            tier: "Low",
          },
        ],
      },
      {
        day: "D+6",
        score: 22,
        tier: "Low",
        breakdown: [
          {
            value: 29,
            tier: "Low",
          },
          {
            value: 25,
            tier: "Low",
          },
          {
            value: 18,
            tier: "Low",
          },
          {
            value: 14,
            tier: "Low",
          },
        ],
      },
    ],
    chart: [
      {
        day: "D−14",
        score: 21,
      },
      {
        day: "D−10",
        score: 29,
      },
      {
        day: "D−8",
        score: 44,
      },
      {
        day: "D−6",
        score: 62,
      },
      {
        day: "D−4",
        score: 48,
      },
      {
        day: "D−2",
        score: 35,
      },
      {
        day: "D0",
        score: 29,
      },
      {
        day: "D+3",
        score: 26,
      },
      {
        day: "D+6",
        score: 22,
      },
    ],
  },
];
export const navItems = [
  { to: "/", bn: "হোম", en: "Home" },
  { to: "/replay", bn: "পুনরাবৃত্তি", en: "Replay" },
  { to: "/portfolio", bn: "পোর্টফোলিও", en: "Portfolio" },
  { to: "/plan", bn: "পরিকল্পনা", en: "Plan" },
  { to: "/alert", bn: "সতর্কবার্তা", en: "Alert" },
  { to: "/about", bn: "কীভাবে কাজ করে", en: "How it works" },
] as const;
export const disclosure = "ILLUSTRATIVE MOCK DATA — SYNTHETIC. Not real results or real borrowers.";
export const footer =
  "Category 2.4 Financial Inclusion · SDG Target 1.5 (supporting 8.10, 13.1) · Round 1 mockup";
export const homeData = {
  eventLabel: "2022 FLOOD · ILLUSTRATIVE SCENARIO",
  alert: "D−6",
  detection: "D0",
  lead: "6 days",
  thresholdLabel: "Alert threshold · 60",
  heroChartPoints: "12,169 65,152 110,125 157,91 205,65 250,41 295,23 340,38 385,70",
  process: [
    { bn: "জলবায়ু ঝুঁকি", en: "Climate shock", description: "বন্যা, অতিবৃষ্টি বা তাপপ্রবাহ" },
    {
      bn: "ফসল ও আয়ের ব্যাঘাত",
      en: "Harvest / income disruption",
      description: "ফসলের ক্ষতি, আয় পিছিয়ে যায়",
    },
    {
      bn: "কিস্তি পরিশোধে চাপ",
      en: "Repayment stress",
      description: "সাপ্তাহিক কিস্তি অনিশ্চিত হয়",
    },
    {
      bn: "দেরিতে সতর্ক হওয়া",
      en: "Late lender detection",
      description: "বকেয়া হওয়ার পর সংকেত মেলে",
    },
  ],
  values: [
    {
      bn: "আগাম সতর্কতা",
      en: "Earlier climate-risk warning",
      description: "এলাকাভিত্তিক ঝুঁকির সংকেত আগে দেখুন, মাঠ পর্যায়ে সময়মতো যোগাযোগ করুন।",
    },
    {
      bn: "পোর্টফোলিও ঝুঁকি চিত্রায়ন",
      en: "Portfolio exposure mapping",
      description: "কোন এলাকায় কত ঋণ ও ঋণগ্রহীতা ঝুঁকির মুখে, এক নজরে বুঝুন।",
    },
    {
      bn: "ফসলভিত্তিক কিস্তি পরিকল্পনা",
      en: "Harvest-aligned repayment plans",
      description: "ফসলের মৌসুমের সঙ্গে মিলিয়ে অনুমোদনযোগ্য কিস্তির বিকল্প বিবেচনা করুন।",
    },
  ],
};
export interface Cohort {
  id: string;
  areaId: string;
  bn: string;
  en: string;
  district: string;
  branch: string;
  crop: string;
  cropBn: string;
  borrowers: string;
  outstanding: string;
  overdue: string;
  due: string;
  tier: RiskTier;
  action: string;
  actionBn: string;
}
export const cohorts: Cohort[] = [
  {
    id: "c1",
    areaId: "sunamganj",
    bn: "সুনামগঞ্জ সদর",
    en: "Sunamganj Sadar",
    district: "Sunamganj",
    branch: "Haor Branch A",
    crop: "Boro rice",
    cropBn: "বোরো ধান",
    borrowers: "248",
    outstanding: "৳ 7,440,000",
    overdue: "12.8%",
    due: "15 Dec 2026",
    tier: "Critical",
    action: "Review & follow up",
    actionBn: "পর্যালোচনা ও যোগাযোগ",
  },
  {
    id: "c2",
    areaId: "sulla",
    bn: "সুল্লা",
    en: "Sulla",
    district: "Sunamganj",
    branch: "Haor Branch B",
    crop: "Boro rice",
    cropBn: "বোরো ধান",
    borrowers: "186",
    outstanding: "৳ 5,580,000",
    overdue: "10.2%",
    due: "16 Dec 2026",
    tier: "Critical",
    action: "Review deferment",
    actionBn: "স্থগিতকরণ পর্যালোচনা",
  },
  {
    id: "c3",
    areaId: "kanaighat",
    bn: "কানাইঘাট",
    en: "Kanaighat",
    district: "Sylhet",
    branch: "Surma Branch A",
    crop: "Aman rice",
    cropBn: "আমন ধান",
    borrowers: "164",
    outstanding: "৳ 4,920,000",
    overdue: "8.5%",
    due: "17 Dec 2026",
    tier: "High",
    action: "Align with harvest",
    actionBn: "ফসলের সঙ্গে সমন্বয়",
  },
  {
    id: "c4",
    areaId: "companiganj",
    bn: "কোম্পানীগঞ্জ",
    en: "Companiganj",
    district: "Sylhet",
    branch: "Surma Branch B",
    crop: "Vegetables",
    cropBn: "সবজি",
    borrowers: "142",
    outstanding: "৳ 3,550,000",
    overdue: "6.3%",
    due: "18 Dec 2026",
    tier: "High",
    action: "Field follow-up",
    actionBn: "মাঠ পর্যায়ে যোগাযোগ",
  },
  {
    id: "c5",
    areaId: "kurigram",
    bn: "কুড়িগ্রাম সদর",
    en: "Kurigram Sadar",
    district: "Kurigram",
    branch: "Brahmaputra A",
    crop: "Aman rice",
    cropBn: "আমন ধান",
    borrowers: "120",
    outstanding: "৳ 3,000,000",
    overdue: "4.1%",
    due: "20 Dec 2026",
    tier: "Moderate",
    action: "Monitor conditions",
    actionBn: "পরিস্থিতি পর্যবেক্ষণ",
  },
  {
    id: "c6",
    areaId: "mymensingh",
    bn: "ময়মনসিংহ সদর",
    en: "Mymensingh Sadar",
    district: "Mymensingh",
    branch: "Brahmaputra B",
    crop: "Vegetables",
    cropBn: "সবজি",
    borrowers: "180",
    outstanding: "৳ 4,500,000",
    overdue: "2.4%",
    due: "21 Dec 2026",
    tier: "Low",
    action: "Routine collection",
    actionBn: "নিয়মিত আদায়",
  },
];
export const portfolioSummary = [
  {
    bn: "মোট ঋণগ্রহীতা",
    en: "Total borrowers",
    value: "1,040",
    detail: "Across six synthetic cohorts",
  },
  {
    bn: "বকেয়া ঋণের পরিমাণ",
    en: "Outstanding exposure (BDT)",
    value: "৳ 28.99M",
    detail: "Illustrative portfolio balance",
  },
  {
    bn: "বকেয়া কিস্তির হার",
    en: "Overdue share",
    value: "8.1%",
    detail: "Predefined portfolio snapshot",
  },
  {
    bn: "উচ্চ ঝুঁকির ঋণগ্রহীতা",
    en: "Borrowers in High / Critical areas",
    value: "740",
    detail: "Climate exposure, not default risk",
  },
];
export const repaymentOptions = [
  {
    id: "defer",
    bn: "স্বল্পমেয়াদি কিস্তি স্থগিতকরণ",
    en: "Short deferment",
    rationale: "ফসল তোলার আগে সাময়িক আয়ের ঘাটতি মোকাবেলায়।",
    detail: "A short pause pending branch authorization.",
  },
  {
    id: "reschedule",
    bn: "কিস্তির সময়সূচি পুনর্নির্ধারণ",
    en: "Installment rescheduling",
    rationale: "ফসল বিক্রির সময়ের সঙ্গে কিস্তির তারিখ সমন্বয়।",
    detail: "Align the collection window with harvest income.",
  },
  {
    id: "reduce",
    bn: "কিস্তির পরিমাণ সাময়িক কমানো",
    en: "Reduced installment",
    rationale: "ক্ষতিগ্রস্ত ফসলের মৌসুমে পরিশোধের চাপ কমাতে।",
    detail: "Temporary relief, subject to MFI approval.",
  },
  {
    id: "priority",
    bn: "আদায়ের অগ্রাধিকার নির্ধারণ",
    en: "Collection priority",
    rationale: "ঝুঁকিপূর্ণ এলাকায় সহায়তামূলক যোগাযোগকে গুরুত্ব দিন।",
    detail: "Prioritize outreach, not punitive collection.",
  },
  {
    id: "followup",
    bn: "মাঠ কর্মকর্তার যোগাযোগ",
    en: "Field-officer follow-up",
    rationale: "কৃষকের পরিস্থিতি যাচাই করে শাখায় জানানো।",
    detail: "Verify crop conditions and discuss authorized options.",
  },
];
export interface Comparison {
  label: string;
  rows: { bn: string; en: string; before: string; after: string; delta: string }[];
}
export const comparisons: Record<string, Comparison> = {
  baseline: {
    label: "No adjustments selected",
    rows: [
      {
        bn: "ঝুঁকিতে থাকা ঋণ",
        en: "Exposure at risk",
        before: "68%",
        after: "68%",
        delta: "No change",
      },
      {
        bn: "প্রত্যাশিত আদায়ের সময়",
        en: "Expected collection timing",
        before: "Weekly",
        after: "Weekly",
        delta: "Current schedule",
      },
      {
        bn: "নগদ প্রবাহে স্বস্তি",
        en: "Estimated cash-flow relief",
        before: "৳ 0",
        after: "৳ 0",
        delta: "No relief modeled",
      },
    ],
  },
  outreach: {
    label: "Outreach-focused scenario",
    rows: [
      {
        bn: "ঝুঁকিতে থাকা ঋণ",
        en: "Exposure at risk",
        before: "68%",
        after: "68%",
        delta: "Exposure unchanged",
      },
      {
        bn: "প্রত্যাশিত আদায়ের সময়",
        en: "Expected collection timing",
        before: "Weekly",
        after: "Weekly + review",
        delta: "Field review added",
      },
      {
        bn: "নগদ প্রবাহে স্বস্তি",
        en: "Estimated cash-flow relief",
        before: "৳ 0",
        after: "৳ 0",
        delta: "No relief modeled",
      },
    ],
  },
  seasonal: {
    label: "Harvest-aligned scenario",
    rows: [
      {
        bn: "ঝুঁকিতে থাকা ঋণ",
        en: "Exposure at risk",
        before: "68%",
        after: "52%",
        delta: "−16 pp · simulated",
      },
      {
        bn: "প্রত্যাশিত আদায়ের সময়",
        en: "Expected collection timing",
        before: "Weekly",
        after: "After harvest",
        delta: "+21 days · simulated",
      },
      {
        bn: "নগদ প্রবাহে স্বস্তি",
        en: "Estimated cash-flow relief",
        before: "৳ 0",
        after: "৳ 186,000",
        delta: "Illustrative relief",
      },
    ],
  },
  combined: {
    label: "Combined support scenario",
    rows: [
      {
        bn: "ঝুঁকিতে থাকা ঋণ",
        en: "Exposure at risk",
        before: "68%",
        after: "44%",
        delta: "−24 pp · simulated",
      },
      {
        bn: "প্রত্যাশিত আদায়ের সময়",
        en: "Expected collection timing",
        before: "Weekly",
        after: "After harvest",
        delta: "+28 days · simulated",
      },
      {
        bn: "নগদ প্রবাহে স্বস্তি",
        en: "Estimated cash-flow relief",
        before: "৳ 0",
        after: "৳ 248,000",
        delta: "Illustrative relief",
      },
    ],
  },
};
export const defaultOptions = [true, true, false, false, true];
export const optionScenarios: Record<string, string> = {
  "00000": "baseline",
  "00001": "outreach",
  "00010": "outreach",
  "00011": "outreach",
  "00100": "seasonal",
  "00101": "seasonal",
  "00110": "seasonal",
  "00111": "seasonal",
  "01000": "seasonal",
  "01001": "seasonal",
  "01010": "seasonal",
  "01011": "seasonal",
  "01100": "combined",
  "01101": "combined",
  "01110": "combined",
  "01111": "combined",
  "10000": "seasonal",
  "10001": "seasonal",
  "10010": "seasonal",
  "10011": "seasonal",
  "10100": "combined",
  "10101": "combined",
  "10110": "combined",
  "10111": "combined",
  "11000": "combined",
  "11001": "combined",
  "11010": "combined",
  "11011": "combined",
  "11100": "combined",
  "11101": "combined",
  "11110": "combined",
  "11111": "combined",
};
export const alerts = [
  {
    areaId: "sunamganj",
    bn: "সুনামগঞ্জ সদর",
    en: "Sunamganj Sadar",
    tier: "High" as RiskTier,
    due: "১৫ ডিসেম্বর (নমুনা)",
    action: "শাখা কর্মকর্তার সঙ্গে যোগাযোগ করুন",
    message:
      "আপনার এলাকায় (সুনামগঞ্জ সদর) বন্যা ও অতিবৃষ্টির উচ্চ ঝুঁকি রয়েছে। কিস্তি পরিশোধে সহায়তার জন্য আপনার শাখা কর্মকর্তার সঙ্গে যোগাযোগ করুন। পরবর্তী কিস্তির তারিখ: ১৫ ডিসেম্বর (নমুনা)।",
  },
  {
    areaId: "kanaighat",
    bn: "কানাইঘাট",
    en: "Kanaighat",
    tier: "High" as RiskTier,
    due: "১৭ ডিসেম্বর (নমুনা)",
    action: "মাঠ কর্মকর্তাকে ফসলের অবস্থা জানান",
    message:
      "আপনার এলাকায় (কানাইঘাট) বন্যা ও অতিবৃষ্টির উচ্চ ঝুঁকি রয়েছে। ফসলের ক্ষতি হলে আপনার মাঠ কর্মকর্তাকে জানান এবং কিস্তি পরিশোধের বিষয়ে শাখার সঙ্গে আলোচনা করুন। পরবর্তী কিস্তির তারিখ: ১৭ ডিসেম্বর (নমুনা)।",
  },
  {
    areaId: "mymensingh",
    bn: "ময়মনসিংহ সদর",
    en: "Mymensingh Sadar",
    tier: "Low" as RiskTier,
    due: "২১ ডিসেম্বর (নমুনা)",
    action: "নিয়মিত কিস্তির প্রস্তুতি রাখুন",
    message:
      "আপনার এলাকায় (ময়মনসিংহ সদর) জলবায়ু ঝুঁকি বর্তমানে কম। নিয়মিত কিস্তি পরিশোধের প্রস্তুতি রাখুন। কোনো অসুবিধা হলে আপনার শাখা কর্মকর্তার সঙ্গে যোগাযোগ করুন। পরবর্তী কিস্তির তারিখ: ২১ ডিসেম্বর (নমুনা)।",
  },
];
export const phoneData = {
  time: "9:41",
  timestamp: "09:41",
  date: "আজ · Today",
  sender: "কিস্তিঢাল · KistiDhal",
  senderNumber: "MFI Branch Officer",
};
export const scoringFormula =
  "Risk = 0.35 × rainfall anomaly\n     + 0.25 × forecast rainfall\n     + 0.20 × flood/heat indicator\n     + 0.20 × crop-calendar exposure";
export const riskRanges: { tier: RiskTier; range: string }[] = [
  { tier: "Low", range: "0–39" },
  { tier: "Moderate", range: "40–59" },
  { tier: "High", range: "60–79" },
  { tier: "Critical", range: "80–100" },
];
export const sources = [
  {
    name: "NASA POWER",
    provides: "Meteorological & agroclimate variables",
    resolution: "Gridded; variable-dependent",
    frequency: "Daily / monthly; to verify",
  },
  {
    name: "CHIRPS",
    provides: "Historical precipitation estimates",
    resolution: "0.05° gridded",
    frequency: "Daily / pentadal; to verify",
  },
  {
    name: "ERA5",
    provides: "Reanalysis weather & climate variables",
    resolution: "Approx. 0.25°; product-dependent",
    frequency: "Hourly; release lag applies",
  },
  {
    name: "Open-Meteo",
    provides: "Weather forecast variables",
    resolution: "Model-dependent",
    frequency: "Model-dependent; to verify",
  },
  {
    name: "Official historical flood records",
    provides: "Event dates & affected-area validation",
    resolution: "Record-dependent",
    frequency: "Event-based; to verify",
  },
];
export const licenseStatus = "To be confirmed before commercial use";
export const limitations = [
  {
    bn: "সম্পূর্ণ নমুনা ঋণগ্রহীতা তথ্য",
    en: "Synthetic borrower data",
    description: "All borrower records and financial figures in this mockup are fictional.",
  },
  {
    bn: "ব্যক্তিগত খেলাপি পূর্বাভাস নয়",
    en: "No individual default prediction",
    description: "Climate exposure cannot establish a borrower’s probability of default.",
  },
  {
    bn: "খেলাপি কমানোর প্রমাণ নেই",
    en: "No proven default reduction",
    description: "No real lender outcome data has been supplied. No reduction is claimed.",
  },
  {
    bn: "ঐতিহাসিক তথ্য যাচাই",
    en: "Historical validation",
    description:
      "Backtesting requires independently verified historical weather and flood records.",
  },
  {
    bn: "স্থানিক তথ্যের সীমাবদ্ধতা",
    en: "Spatial resolution",
    description:
      "District-level granularity may be necessary where reliable upazila-level data is unavailable.",
  },
  {
    bn: "পূর্বাভাসের অনিশ্চয়তা",
    en: "Forecast uncertainty",
    description:
      "Weather forecasts can be wrong. The full product should communicate uncertainty and ranges.",
  },
  {
    bn: "প্রাতিষ্ঠানিক অনুমোদন",
    en: "Financial authorization",
    description:
      "All repayment adjustments require MFI approval; messages do not authorize relief.",
  },
  {
    bn: "তথ্য ব্যবহারের লাইসেন্স",
    en: "Data licensing",
    description: "Commercial data rights must be confirmed before deployment.",
  },
];
export const pageMeta = {
  home: {
    title: "কিস্তিঢাল | KistiDhal — Climate-resilient microfinance",
    description:
      "A Bangla-first, synthetic-data prototype for earlier climate-risk awareness and harvest-aligned microfinance planning.",
  },
  replay: {
    title: "Historical Flood Replay | KistiDhal",
    description:
      "Explore a predefined illustrative Sylhet–Sunamganj flood timeline, area-level risk, exposure and false alarms.",
  },
  portfolio: {
    title: "Portfolio Exposure & Watchlist | KistiDhal",
    description:
      "Review six synthetic farmer cohorts, climate-risk exposure and predefined collection priorities.",
  },
  plan: {
    title: "Harvest-Aligned Repayment Planner | KistiDhal",
    description:
      "Compare predefined hypothetical repayment support scenarios. All adjustments require MFI authorization.",
  },
  alert: {
    title: "Bangla Farmer Alert Preview | KistiDhal",
    description:
      "Preview and copy three predefined, area-specific Bangla farmer alerts in SMS or WhatsApp presentation.",
  },
  about: {
    title: "How It Works & Limitations | KistiDhal",
    description:
      "Understand the documented scoring concept, planned data sources and responsible-use limitations of this static prototype.",
  },
};
