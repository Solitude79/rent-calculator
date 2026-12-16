const group = (n: number) =>
  String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');

export const formatRub = (v: number) => `${group(v)} ₽`;

export const formatPercent = (v: number) =>
  `${v.toLocaleString('ru-RU', { maximumFractionDigits: 1 })} %`;

export const formatStays = (v: number) =>
  v.toLocaleString('ru-RU', { maximumFractionDigits: 1 });
