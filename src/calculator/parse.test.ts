import { parseNumber } from './parse';

test.each([
  ['3500', 3500],
  ['2,5', 2.5],
  [' 1 000 ', 1000],
  ['', 0],
  ['abc', 0],
  ['-5', 0],
  [',', 0],
])('parseNumber(%j) = %d', (raw, expected) => {
  expect(parseNumber(raw)).toBe(expected);
});
