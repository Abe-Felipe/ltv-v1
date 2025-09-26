import { useState } from "react";

export type LastVisitFilter = "" | "1-30" | "31-60" | "61-90" | "90+";

export function useLastVisitFilter() {
  const [lastVisitFilter, setLastVisitFilter] = useState<LastVisitFilter>("");
  return { lastVisitFilter, setLastVisitFilter };
}
