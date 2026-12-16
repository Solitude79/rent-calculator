import { formatPercent, formatRub, formatStays } from './format';

test('formatRub группирует разряды неразрывным пробелом', () => {
  expect(formatRub(38440)).toBe('38\u00A0440 ₽');
  expect(formatRub(63000)).toBe('63\u00A0000 ₽');
  expect(formatRub(0)).toBe('0 ₽');
});
test('formatPercent — не больше одного знака, запятая', () => {
  expect(formatPercent(12)).toBe('12 %');
  expect(formatPercent(100 * 0.075)).toBe('7,5 %');
});
test('formatStays — то же без процента', () => {
  expect(formatStays(7.2)).toBe('7,2');
  expect(formatStays(18)).toBe('18');
});
