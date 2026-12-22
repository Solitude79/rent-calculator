import {
  breakEvenNights,
  breakEvenNightsNdfl,
  computeAnnual,
  computeLongTerm,
  computeLongTermNdfl,
  computeMonth,
  ndflTax,
} from './calc';

const BASE_COSTS = {
  stayLength: 2.5,
  cleaning: 900,
  utilities: 6000,
  other: 2000,
  commission: 0.12,
  taxRate: 0.04,
  touristRate: 0,
  touristInPrice: false,
};

test('дефолтный месяц', () => {
  expect(computeMonth({ price: 3500, nights: 18 }, BASE_COSTS)).toEqual({
    revenue: 63000,
    fees: 7560,
    stays: 7.2,
    cleaning: 6480,
    tax: 2520,
    touristTax: 0,
    touristCost: 0,
    net: 38440,
  });
});
test('нулевые ночи: расходы остаются', () => {
  const r = computeMonth({ price: 3500, nights: 0 }, BASE_COSTS);
  expect(r).toMatchObject({
    revenue: 0,
    stays: 0,
    cleaning: 0,
    tax: 0,
    net: -8000,
  });
});
test('срок проживания 0 не делит на ноль', () => {
  const r = computeMonth(
    { price: 3500, nights: 18 },
    { ...BASE_COSTS, stayLength: 0 },
  );
  expect(r.stays).toBe(18);
  expect(r.cleaning).toBe(16200);
});
test('тур. налог сверху не меняет net', () => {
  const c = { ...BASE_COSTS, touristRate: 0.02 };
  const r = computeMonth({ price: 20000, nights: 10 }, c);
  expect(r.touristTax).toBe(4000);
  expect(r.touristCost).toBe(0);
  expect(r.net).toBe(
    computeMonth({ price: 20000, nights: 10 }, BASE_COSTS).net,
  );
});
test('тур. налог в цене вычитается и берётся от цены без налога', () => {
  const c = { ...BASE_COSTS, touristRate: 0.02, touristInPrice: true };
  const r = computeMonth({ price: 20000, nights: 10 }, c);
  expect(r.touristTax).toBeCloseTo(3921.57, 2);
  expect(r.touristCost).toBe(r.touristTax);
  expect(r.net).toBeCloseTo(
    computeMonth({ price: 20000, nights: 10 }, BASE_COSTS).net - r.touristTax,
    2,
  );
});
test('минимум тур. налога 100 ₽ за ночь', () => {
  const c = { ...BASE_COSTS, touristRate: 0.02 };
  expect(computeMonth({ price: 3500, nights: 18 }, c).touristTax).toBe(1800);
});
test('год без сезона — 12 одинаковых месяцев', () => {
  const m = computeMonth({ price: 3500, nights: 18 }, BASE_COSTS);
  const a = computeAnnual(m, m, 0);
  expect(a).toMatchObject({
    revenue: 756000,
    net: 461280,
    avgNet: 38440,
    highMonths: 0,
  });
});
test('год с высоким сезоном 3 месяца', () => {
  const base = computeMonth({ price: 3500, nights: 18 }, BASE_COSTS);
  const high = computeMonth({ price: 5000, nights: 26 }, BASE_COSTS);
  const a = computeAnnual(base, high, 3);
  expect(high.net).toBe(91840);
  expect(a).toMatchObject({ revenue: 957000, net: 621480, highMonths: 3 });
  expect(a.avgNet).toBeCloseTo(51790, 5);
});
test('НДФЛ 13–22 % по прогрессивной шкале', () => {
  expect(ndflTax(0)).toBe(0);
  expect(ndflTax(2_400_000)).toBe(312_000);
  expect(ndflTax(3_000_000)).toBe(402_000);
  expect(ndflTax(5_000_000)).toBe(702_000);
  expect(ndflTax(6_000_000)).toBe(882_000);
  expect(ndflTax(20_000_000)).toBe(3_402_000);
  expect(ndflTax(50_000_000)).toBe(9_402_000);
  expect(ndflTax(60_000_000)).toBe(11_602_000);
});
test('долгосрочная аренда на НДФЛ считается по своей годовой базе', () => {
  expect(computeLongTermNdfl(200_000, 2_000)).toBe(172_000);
  expect(computeLongTermNdfl(300_000, 2_000)).toBe(257_000);
});
test('порог на НДФЛ ниже 2,4 млн совпадает с плоской ставкой 13 %', () => {
  expect(
    breakEvenNightsNdfl({
      price: 4000,
      commission: 0.12,
      cleaning: 1000,
      stayLength: 2.5,
      touristInPrice: false,
      touristRate: 0,
      longNet: 30560,
      utilities: 7000,
      other: 2500,
      highPrice: 5500,
      highNights: 26,
      highMonths: 0,
    }),
  ).toBeCloseTo(15.4077, 3);
});
test('порог на НДФЛ выше 2,4 млн учитывает прогрессию', () => {
  expect(
    breakEvenNightsNdfl({
      price: 10000,
      commission: 0.12,
      cleaning: 1000,
      stayLength: 2.5,
      touristInPrice: false,
      touristRate: 0,
      longNet: 200000,
      utilities: 7000,
      other: 2500,
      highPrice: 10000,
      highNights: 0,
      highMonths: 0,
    }),
  ).toBeCloseTo(29.7826, 3);
});
test('порог на НДФЛ не завышается на целой границе', () => {
  const nights = breakEvenNightsNdfl({
    price: 10000,
    commission: 0,
    cleaning: 0,
    stayLength: 2.5,
    touristInPrice: false,
    touristRate: 0,
    longNet: 216500,
    utilities: 0,
    other: 0,
    highPrice: 0,
    highNights: 0,
    highMonths: 0,
  });
  expect(nights).toBeCloseTo(25, 9);
  expect(Math.ceil(nights)).toBe(25);
});
test('долгосрочная и точка окупаемости', () => {
  expect(computeLongTerm(35000, 2000, 0.04)).toBe(31600);
  expect(
    breakEvenNights({
      price: 3500,
      commission: 0.12,
      taxRate: 0.04,
      cleaning: 900,
      stayLength: 2.5,
      touristInPrice: false,
      touristRate: 0,
      longNet: 31600,
      utilities: 6000,
      other: 2000,
      highMonths: 0,
      highNet: 0,
    }),
  ).toBeCloseTo(15.3488, 3);
});
test('порог с высоким сезоном учитывает годовой доход', () => {
  expect(
    breakEvenNights({
      price: 4000,
      commission: 0.12,
      taxRate: 0.04,
      cleaning: 1000,
      stayLength: 2.5,
      touristInPrice: false,
      touristRate: 0,
      longNet: 33980,
      utilities: 7000,
      other: 2500,
      highMonths: 3,
      highNet: 100220,
    }),
  ).toBeCloseTo(7.2297, 3);
});
test('высокий сезон сам покрывает разницу — порог 0', () => {
  expect(
    breakEvenNights({
      price: 4000,
      commission: 0.12,
      taxRate: 0.04,
      cleaning: 1000,
      stayLength: 2.5,
      touristInPrice: false,
      touristRate: 0,
      longNet: 33980,
      utilities: 7000,
      other: 2500,
      highMonths: 3,
      highNet: 200000,
    }),
  ).toBe(0);
});
test('нет прибыли с ночи и сезон не покрывает разницу — бесконечность', () => {
  expect(
    breakEvenNights({
      price: 100,
      commission: 0.12,
      taxRate: 0.04,
      cleaning: 1000,
      stayLength: 2.5,
      touristInPrice: false,
      touristRate: 0,
      longNet: 33980,
      utilities: 7000,
      other: 2500,
      highMonths: 3,
      highNet: 0,
    }),
  ).toBe(Infinity);
});
test('нет прибыли с ночи — бесконечность', () => {
  expect(
    breakEvenNights({
      price: 100,
      commission: 0.12,
      taxRate: 0.04,
      cleaning: 900,
      stayLength: 2.5,
      touristInPrice: false,
      touristRate: 0,
      longNet: 31600,
      utilities: 6000,
      other: 2000,
      highMonths: 0,
      highNet: 0,
    }),
  ).toBe(Infinity);
});
