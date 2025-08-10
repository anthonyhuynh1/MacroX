"use client";
import { useEffect, useState } from "react";

export type SidebarState = {
  econ: boolean;
  markets: boolean;
  intl: boolean;
};

const KEY = "macro_sidebar_state_v1";
const defaultState: SidebarState = { econ: true, markets: true, intl: true };

export function useSidebarState() {
  const [state, setState] = useState<SidebarState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...defaultState, ...JSON.parse(raw) });
    } catch {}
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state, hydrated]);

  function toggle(section: keyof SidebarState) {
    setState((s) => ({ ...s, [section]: !s[section] }));
  }

  return { state, setState, toggle };
}


