"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Currency, Inputs } from "./model";

interface Store {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  calc: Inputs;
  setCalc: (i: Inputs) => void;
  calcTouched: boolean;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [calc, setCalcState] = useState<Inputs>({ industry: "saas", team: "m", bottleneck: "sales", weeklyHours: 160 });
  const [calcTouched, setTouched] = useState(false);
  const value = useMemo<Store>(
    () => ({
      currency, setCurrency, calc, calcTouched,
      setCalc: (i) => { setCalcState(i); setTouched(true); },
    }),
    [currency, calc, calcTouched],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
}
