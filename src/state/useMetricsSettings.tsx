"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import type { MetricRange, MetricsSettings } from "../lib/types";
import { segmentCriteriaSchema } from "../lib/segmentCriteria";

const presetDefault: MetricsSettings = {
  version: 1,
  visitPeriods: [
    { label: "1–30", min: 1, max: 30 },
    { label: "31–60", min: 31, max: 60 },
    { label: "61–90", min: 61, max: 90 },
    { label: "90+", min: 90, max: null },
  ],
  frequencyRanges: [
    { label: "0–1", min: 0, max: 1 },
    { label: "2–5", min: 2, max: 5 },
    { label: "6–12", min: 6, max: 12 },
    { label: "13+", min: 13, max: null },
  ],
  ticketRanges: [
    { label: "0–100", min: 0, max: 100 },
    { label: "100–300", min: 100, max: 300 },
    { label: "300–600", min: 300, max: 600 },
    { label: "600+", min: 600, max: null },
  ],
  lifetimeYears: 3,
  cac: 100,
  vertical: "petshop",
  segmentCriteria: {
    VIP: { minAOV: 600, minFrequency: 12 },
    Promissor: { minAOV: 300, minFrequency: 6 },
    Esporadico: { minFrequency: 2, maxFrequency: 5 },
  },
};

const presets = {
  petshop: presetDefault,
  clinica: { ...presetDefault, lifetimeYears: 4, cac: 150 },
  agro: { ...presetDefault, lifetimeYears: 5, cac: 200 },
};

const validateRanges = (ranges: MetricRange[]): MetricRange[] => {
  // Ordenar e impedir overlaps
  const sorted = [...ranges].sort((a, b) => a.min - b.min);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].min <= (sorted[i - 1].max || Infinity)) {
      throw new Error("Ranges overlap");
    }
  }
  return sorted;
};

const MetricsSettingsContext = createContext<{
  settings: MetricsSettings;
  setSettings: (settings: MetricsSettings) => void;
  applyPreset: (vertical: "petshop" | "clinica" | "agro") => void;
  resetToDefault: () => void;
} | null>(null);

export const MetricsSettingsProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [settings, setSettingsState] = useState<MetricsSettings>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("metricsSettings@v1");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return presetDefault;
        }
      }
    }
    return presetDefault;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("metricsSettings@v1", JSON.stringify(settings));
    }
  }, [settings]);

  const setSettings = (newSettings: MetricsSettings) => {
    // Validar ranges
    newSettings.visitPeriods = validateRanges(newSettings.visitPeriods);
    newSettings.frequencyRanges = validateRanges(newSettings.frequencyRanges);
    newSettings.ticketRanges = validateRanges(newSettings.ticketRanges);
    // Validar critérios de segmento com Zod
    segmentCriteriaSchema.parse(newSettings.segmentCriteria);
    setSettingsState(newSettings);
  };

  const applyPreset = (vertical: "petshop" | "clinica" | "agro") => {
    setSettings(presets[vertical]);
  };

  const resetToDefault = () => {
    setSettings(presetDefault);
  };

  return (
    <MetricsSettingsContext.Provider
      value={{ settings, setSettings, applyPreset, resetToDefault }}
    >
      {children}
    </MetricsSettingsContext.Provider>
  );
};

export const useMetricsSettings = () => {
  const context = useContext(MetricsSettingsContext);
  if (!context)
    throw new Error(
      "useMetricsSettings must be used within MetricsSettingsProvider"
    );
  return context;
};
