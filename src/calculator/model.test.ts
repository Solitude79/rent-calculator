import { DEFAULTS } from './defaults';
import { buildResult } from './model';
import type { CalculatorState } from './types';

const withState = (patch: Partial<CalculatorState>) =>
  buildResult({ ...DEFAULTS, ...patch });

test('дефолты дают эталонные цифры', () => {
  const r = buildResult(DEFAULTS);
  expect(r.month.net).toBe(43780);
  expect(r.annual.net).toBe(525360);
  expect(r.nights).toBe(18);
  expect(r.costs.commission).toBe(0.12);
  expect(r.costs.taxRate).toBe(0.04);
  expect(r.longNet).toBe(33980);
  expect(r.diff).toBe(9800);
  expect(Math.ceil(r.breakEven)).toBe(15);
  expect(r.npdLimitExceeded).toBe(false);
});
test('режим % при 60 % даёт те же 18 ночей', () => {
  const r = withState({ loadMode: 'pct', loadPct: '60' });
  expect(r.nights).toBe(18);
  expect(r.month.net).toBe(43780);
});
test('доли нормализуются, если сумма не 100', () => {
  const r = withState({
    channels: [
      { name: 'A', share: '60', fee: '0' },
      { name: 'B', share: '60', fee: '15' },
    ],
  });
  expect(r.costs.commission).toBeCloseTo(0.075, 10);
});
test('нулевые доли — комиссия 0', () => {
  const r = withState({
    channels: [{ name: 'A', share: '0', fee: '15' }],
  });
  expect(r.costs.commission).toBe(0);
});
test('высокий сезон', () => {
  const r = withState({
    highSeason: true,
    highMonths: '3',
    highPrice: '5500',
    highNights: '26',
  });
  expect(r.annual.net).toBe(694680);
  expect(r.highMonths).toBe(3);
  expect(r.diff).toBeCloseTo(694680 / 12 - 33980, 5);
});
test('высокий сезон учитывается в пороге выгодности', () => {
  const r = withState({
    highSeason: true,
    highMonths: '3',
    highPrice: '5500',
    highNights: '26',
  });
  expect(r.breakEven).toBeCloseTo(7.2297, 3);
  expect(Math.ceil(r.breakEven)).toBe(8);
});
test('граница 7/8 ночей соответствует годовой разнице', () => {
  const season = {
    highSeason: true,
    highMonths: '3',
    highPrice: '5500',
    highNights: '26',
  };
  expect(withState({ ...season, nights: '7' }).diff).toBeLessThan(0);
  expect(withState({ ...season, nights: '8' }).diff).toBeGreaterThan(0);
});
test('высокий сезон ограничен 12 месяцами', () => {
  expect(withState({ highSeason: true, highMonths: '20' }).highMonths).toBe(12);
});
test('своя ставка налога', () => {
  const r = withState({ taxMode: 'custom', customTaxRate: '8' });
  expect(r.costs.taxRate).toBe(0.08);
  expect(r.month.tax).toBe(5760);
});
test('лимит НПД превышен', () => {
  const r = withState({
    price: '10000',
    loadMode: 'nights',
    nights: '30',
  });
  expect(r.annual.revenue).toBe(3600000);
  expect(r.npdLimitExceeded).toBe(true);
  expect(
    withState({ price: '10000', nights: '30', taxMode: 'usn6' })
      .npdLimitExceeded,
  ).toBe(false);
});
test('нулевая загрузка: выручка 0, минус ЖКУ и прочие', () => {
  const r = withState({ nights: '0' });
  expect(r.month.revenue).toBe(0);
  expect(r.month.stays).toBe(0);
  expect(r.month.cleaning).toBe(0);
  expect(r.month.net).toBe(-9500);
});
test('УСН 6 % и своя ставка 8 % дают разные суммы налога', () => {
  const usn = withState({ taxMode: 'usn6' });
  const custom = withState({ taxMode: 'custom', customTaxRate: '8' });
  expect(usn.month.tax).toBe(4320);
  expect(custom.month.tax).toBe(5760);
});
