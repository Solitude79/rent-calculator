export type LoadMode = 'nights' | 'pct';

export type TaxModeId = 'npd4' | 'npd6' | 'usn6' | 'ndfl13' | 'custom';

export interface Channel {
  name: string;
  share: string;
  fee: string;
}

export interface TaxMode {
  id: TaxModeId;
  label: string;
  rate: number;
}

export interface CalculatorState {
  price: string;
  loadMode: LoadMode;
  nights: string;
  loadPct: string;
  stayLength: string;
  cleaning: string;
  utilities: string;
  other: string;
  taxMode: TaxModeId;
  customTaxRate: string;
  touristEnabled: boolean;
  touristRate: string;
  touristInPrice: boolean;
  highSeason: boolean;
  highMonths: string;
  highPrice: string;
  highNights: string;
  longRate: string;
  longExpenses: string;
  channels: Channel[];
}

export interface Costs {
  stayLength: number;
  cleaning: number;
  utilities: number;
  other: number;
  commission: number;
  taxRate: number;
  touristRate: number;
  touristInPrice: boolean;
}

export interface MonthResult {
  revenue: number;
  fees: number;
  stays: number;
  cleaning: number;
  tax: number;
  touristTax: number;
  touristCost: number;
  net: number;
}

export interface AnnualResult {
  revenue: number;
  net: number;
  avgNet: number;
  highMonths: number;
  highMonth: MonthResult;
}

export interface ResultModel {
  price: number;
  nights: number;
  loadPct: number;
  month: MonthResult;
  costs: Costs;
  highSeason: boolean;
  highMonths: number;
  highMonth: MonthResult;
  annual: AnnualResult;
  longNet: number;
  diff: number;
  breakEven: number;
  npdLimitExceeded: boolean;
}
