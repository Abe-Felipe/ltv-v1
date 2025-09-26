import { create } from "zustand";

export type PeriodType = "ano" | "trimestre" | "30d" | "custom";

interface PeriodState {
  activePeriod: PeriodType;
  windowDays: number;
  setActivePeriod: (period: PeriodType) => void;
}

export const usePeriodStore = create<PeriodState>((set) => ({
  activePeriod: "ano",
  windowDays: 365,
  setActivePeriod: (period: PeriodType) => {
    const windowDays = {
      ano: 365,
      trimestre: 90,
      "30d": 30,
      custom: 365, // será sobrescrito pelo DateRangePicker
    }[period];

    set({ activePeriod: period, windowDays });
  },
}));
