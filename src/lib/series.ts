export type SeriesKey = keyof typeof SERIES;

export const SERIES = {
  // Macro – Prices
  CPIAUCSL: { name: "CPI (All Urban Consumers)", unit: "", freq: "M" },
  CPILFESL: { name: "Core CPI (ex Food & Energy)", unit: "", freq: "M" },
  PCEPI:    { name: "PCE Price Index", unit: "", freq: "M" },
  PCEPILFE: { name: "Core PCE Price Index", unit: "", freq: "M" },

  // Labor
  UNRATE:   { name: "Unemployment Rate", unit: "%", freq: "M" },
  PAYEMS:   { name: "Nonfarm Payrolls", unit: "k", freq: "M" },
  CIVPART:  { name: "Labor Force Participation", unit: "%", freq: "M" },
  JTSJOL:   { name: "Job Openings (JOLTS)", unit: "k", freq: "M" },

  // Growth / Production
  GDPC1:    { name: "Real GDP (Chained 2017$)", unit: "B$", freq: "Q" },
  INDPRO:   { name: "Industrial Production Index", unit: "", freq: "M" },
  NAPM:     { name: "ISM Manufacturing PMI", unit: "", freq: "M" },

  // Consumption & Trade
  RSAFS:    { name: "Retail Sales (Advance)", unit: "B$", freq: "M" },
  BOPGSTB:  { name: "Trade Balance", unit: "B$", freq: "M" },

  // Markets – Rates / Yields / Credit
  FEDFUNDS: { name: "Effective Fed Funds Rate", unit: "%", freq: "M" },
  DGS2:     { name: "2-Year Treasury Yield", unit: "%", freq: "D" },
  DGS10:    { name: "10-Year Treasury Yield", unit: "%", freq: "D" },
  DGS30:    { name: "30-Year Treasury Yield", unit: "%", freq: "D" },
  BAA10Y:   { name: "BAA – 10Y Treasury Spread", unit: "%", freq: "M" },
  MORTGAGE30US:{ name: "30Y Mortgage Rate", unit: "%", freq: "W" },

  // Markets – Equities / Vol
  SP500:    { name: "S&P 500 Index", unit: "", freq: "D" },
  VIXCLS:   { name: "VIX", unit: "", freq: "D" },

  // Commodities
  DCOILWTICO:{ name: "WTI Crude Oil", unit: "$", freq: "D" },
  GOLDAMGBD228NLBM:{ name: "Gold (London AM Fix)", unit: "$", freq: "D" },

  // FX / USD
  DTWEXBGS: { name: "US Dollar Index (Broad)", unit: "", freq: "D" },
} as const;

export type Obs = { date: string; value: number };


