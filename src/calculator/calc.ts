import type { AnnualResult, Costs, MonthResult } from './types';

export interface MonthInput {
  price: number;
  nights: number;
}

export interface BreakEvenArgs {
  price: number;
  commission: number;
  taxRate: number;
  cleaning: number;
  stayLength: number;
  touristInPrice: boolean;
  touristRate: number;
  longNet: number;
  utilities: number;
  other: number;
  highMonths: number;
  highNet: number;
}

export interface NdflBreakEvenArgs {
  price: number;
  commission: number;
  cleaning: number;
  stayLength: number;
  touristInPrice: boolean;
  touristRate: number;
  longNet: number;
  utilities: number;
  other: number;
  highPrice: number;
  highNights: number;
  highMonths: number;
}

const NDFL_BRACKETS = [
  { upTo: 2_400_000, rate: 0.13 },
  { upTo: 5_000_000, rate: 0.15 },
  { upTo: 20_000_000, rate: 0.18 },
  { upTo: 50_000_000, rate: 0.2 },
  { upTo: Infinity, rate: 0.22 },
] as const;

const MAX_BREAK_EVEN_NIGHTS = 30;

export function ndflTax(annualIncome: number): number {
  const income = Math.max(0, annualIncome);
  let tax = 0;
  let lower = 0;

  for (const { upTo, rate } of NDFL_BRACKETS) {
    if (income <= lower) break;
    const upper = Math.min(income, upTo);
    tax += (upper - lower) * rate;
    if (income <= upTo) break;
    lower = upTo;
  }

  return tax;
}

export function computeMonth(
  { price, nights }: MonthInput,
  costs: Costs,
): MonthResult {
  const revenue = price * nights;
  const fees = revenue * costs.commission;
  const stays = nights > 0 ? nights / Math.max(1, costs.stayLength) : 0;
  const cleaning = stays * costs.cleaning;
  const tax = revenue * costs.taxRate;

  let touristTax = 0;
  if (costs.touristRate > 0 && nights > 0) {
    const base = costs.touristInPrice ? price / (1 + costs.touristRate) : price;
    touristTax = Math.max(base * costs.touristRate, 100) * nights;
  }

  const touristCost = costs.touristInPrice ? touristTax : 0;
  const net =
    revenue -
    fees -
    cleaning -
    costs.utilities -
    costs.other -
    tax -
    touristCost;

  return {
    revenue,
    fees,
    stays,
    cleaning,
    tax,
    touristTax,
    touristCost,
    net,
  };
}

export function computeAnnual(
  base: MonthResult,
  high: MonthResult,
  highMonths: number,
): AnnualResult {
  const revenue = base.revenue * (12 - highMonths) + high.revenue * highMonths;
  const net = base.net * (12 - highMonths) + high.net * highMonths;

  return {
    revenue,
    net,
    avgNet: net / 12,
    highMonths,
    highMonth: high,
  };
}

export function computeLongTerm(
  longRate: number,
  longExpenses: number,
  taxRate: number,
): number {
  return longRate * (1 - taxRate) - longExpenses;
}

export function computeLongTermNdfl(
  longRate: number,
  longExpenses: number,
): number {
  return longRate - ndflTax(longRate * 12) / 12 - longExpenses;
}

export function breakEvenNights(args: BreakEvenArgs): number {
  const tourist =
    args.touristInPrice && args.touristRate > 0
      ? Math.max((args.price / (1 + args.touristRate)) * args.touristRate, 100)
      : 0;
  const nightProfit =
    args.price * (1 - args.commission - args.taxRate) -
    args.cleaning / Math.max(1, args.stayLength) -
    tourist;
  const fixedCosts = args.utilities + args.other;
  const highMonths = Math.min(12, Math.max(0, args.highMonths));
  const ordinaryMonths = 12 - highMonths;

  if (ordinaryMonths === 0) {
    return args.highNet >= args.longNet ? 0 : Infinity;
  }

  if (nightProfit <= 0) {
    const averageNetAtZero =
      (ordinaryMonths * -fixedCosts + highMonths * args.highNet) / 12;
    return averageNetAtZero >= args.longNet ? 0 : Infinity;
  }

  const requiredNights =
    (12 * args.longNet -
      highMonths * args.highNet +
      ordinaryMonths * fixedCosts) /
    (ordinaryMonths * nightProfit);

  return Math.max(0, requiredNights);
}

export function breakEvenNightsNdfl(args: NdflBreakEvenArgs): number {
  const highMonths = Math.min(12, Math.max(0, args.highMonths));
  const ordinaryMonths = 12 - highMonths;
  const costs: Costs = {
    stayLength: args.stayLength,
    cleaning: args.cleaning,
    utilities: args.utilities,
    other: args.other,
    commission: args.commission,
    taxRate: 0,
    touristRate: args.touristRate,
    touristInPrice: args.touristInPrice,
  };
  const highMonth = computeMonth(
    { price: args.highPrice, nights: Math.max(0, args.highNights) },
    costs,
  );
  const targetAnnual = args.longNet * 12;

  const annualNet = (nights: number) => {
    const base = computeMonth({ price: args.price, nights }, costs);
    const annualRevenue =
      base.revenue * ordinaryMonths + highMonth.revenue * highMonths;
    const preTaxNet = base.net * ordinaryMonths + highMonth.net * highMonths;
    return preTaxNet - ndflTax(annualRevenue);
  };

  if (annualNet(0) >= targetAnnual) return 0;
  if (ordinaryMonths === 0) return Infinity;
  if (annualNet(MAX_BREAK_EVEN_NIGHTS) < targetAnnual) return Infinity;

  let low = 0;
  let high = MAX_BREAK_EVEN_NIGHTS;
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (annualNet(mid) >= targetAnnual) high = mid;
    else low = mid;
  }

  return high;
}
