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
