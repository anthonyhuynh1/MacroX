import type { Obs } from "./series";

export function pctChange(data: Obs[], k: number) {
  const out: Obs[] = [];
  for (let i = 0; i < data.length; i++) {
    if (i < k || data[i - k].value === 0) {
      out.push({ ...data[i], value: Number.NaN });
      continue;
    }
    const v = ((data[i].value - data[i - k].value) / Math.abs(data[i - k].value)) * 100;
    out.push({ date: data[i].date, value: v });
  }
  return out;
}
export const yoy = (d: Obs[]) => pctChange(d, 12);
export const mom = (d: Obs[]) => pctChange(d, 1);

export function filterRange(data: Obs[], start?: string, end?: string) {
  return data.filter((o) => (!start || o.date >= start) && (!end || o.date <= end));
}

export function clean(d: Obs[]) {
  return d.filter((o) => Number.isFinite(o.value));
}


