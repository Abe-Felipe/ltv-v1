"use client";

import { ReactNode } from "react";
import { MetricsSettingsProvider } from "../src/state/useMetricsSettings";

export function ClientProviders({ children }: { children: ReactNode }) {
  return <MetricsSettingsProvider>{children}</MetricsSettingsProvider>;
}
