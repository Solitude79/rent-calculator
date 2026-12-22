import {
  breakEvenNights,
  breakEvenNightsNdfl,
  computeAnnual,
  computeLongTerm,
  computeLongTermNdfl,
  computeMonth,
  ndflTax,
} from './calc';
import { TAX_MODES } from './defaults';
import { parseNumber } from './parse';
import type { CalculatorState, Costs, ResultModel } from './types';

const MAX_NIGHTS = 30;
const NPD_LIMIT = 2_400_000;

function averageCommission(channels: CalculatorState['channels']): number {
  let sharesSum = 0;
  let weighted = 0;

  for (const channel of channels) {
    const share = parseNumber(channel.share);
    sharesSum += share;
    weighted += share * parseNumber(channel.fee);
  }

  return sharesSum > 0 ? weighted / sharesSum / 100 : 0;
}

function taxRateOf(state: CalculatorState): number {
  if (state.taxMode === 'custom') {
    return parseNumber(state.customTaxRate) / 100;
  }

  const mode = TAX_MODES.find((item) => item.id === state.taxMode);
  return (mode?.rate ?? 0) / 100;
}

export function buildResult(state: CalculatorState): ResultModel {
  const price = parseNumber(state.price);
  const nights =
    state.loadMode === 'nights'
      ? Math.min(MAX_NIGHTS, parseNumber(state.nights))
      : Math.min(MAX_NIGHTS, (parseNumber(state.loadPct) / 100) * MAX_NIGHTS);
  const loadPct = (nights / MAX_NIGHTS) * 100;
  const highPrice = parseNumber(state.highPrice);
  const highNights = Math.min(MAX_NIGHTS, parseNumber(state.highNights));
  const highMonths = state.highSeason
    ? Math.min(12, Math.floor(parseNumber(state.highMonths)))
    : 0;

  const commission = averageCommission(state.channels);
  const isNdfl = state.taxMode === 'ndfl13';
  const annualRevenue =
    price * nights * (12 - highMonths) + highPrice * highNights * highMonths;
  const taxRate = isNdfl
    ? annualRevenue > 0
      ? ndflTax(annualRevenue) / annualRevenue
      : 0
    : taxRateOf(state);
  const touristRate = state.touristEnabled
    ? parseNumber(state.touristRate) / 100
    : 0;

  const costs: Costs = {
    stayLength: parseNumber(state.stayLength),
    cleaning: parseNumber(state.cleaning),
    utilities: parseNumber(state.utilities),
    other: parseNumber(state.other),
    commission,
    taxRate,
    touristRate,
    touristInPrice: state.touristInPrice,
  };

  const month = computeMonth({ price, nights }, costs);
  const highMonth = computeMonth(
    { price: highPrice, nights: highNights },
    costs,
  );
  const annual = computeAnnual(month, highMonth, highMonths);

  const longRate = parseNumber(state.longRate);
  const longExpenses = parseNumber(state.longExpenses);
  const longNet = isNdfl
    ? computeLongTermNdfl(longRate, longExpenses)
    : computeLongTerm(longRate, longExpenses, taxRate);
  const diff = annual.avgNet - longNet;
  const breakEven = isNdfl
    ? breakEvenNightsNdfl({
        price,
        commission,
        cleaning: costs.cleaning,
        stayLength: costs.stayLength,
        touristInPrice: costs.touristInPrice,
        touristRate: costs.touristRate,
        longNet,
        utilities: costs.utilities,
        other: costs.other,
        highPrice,
        highNights,
        highMonths,
      })
    : breakEvenNights({
        price,
        commission,
        taxRate,
        cleaning: costs.cleaning,
        stayLength: costs.stayLength,
        touristInPrice: costs.touristInPrice,
        touristRate: costs.touristRate,
        longNet,
        utilities: costs.utilities,
        other: costs.other,
        highMonths,
        highNet: highMonth.net,
      });
  const npdLimitExceeded =
    state.taxMode.startsWith('npd') && annual.revenue > NPD_LIMIT;

  return {
    price,
    nights,
    loadPct,
    month,
    costs,
    highSeason: state.highSeason,
    highMonths,
    highMonth,
    annual,
    longNet,
    diff,
    breakEven,
    npdLimitExceeded,
  };
}
