import type { CalculatorState, Channel, TaxMode } from './types';

export const DEFAULT_CHANNELS: Channel[] = [
  {
    name: 'Прямые брони (сайт, звонки, постоянные гости)',
    share: '20',
    fee: '0',
  },
  { name: 'Авито', share: '50', fee: '15' },
  { name: 'Суточно.ру', share: '30', fee: '15' },
  { name: 'Островок', share: '0', fee: '15' },
  { name: 'Яндекс Путешествия', share: '0', fee: '15' },
];

export const TAX_MODES: TaxMode[] = [
  { id: 'npd4', label: 'НПД 4 % — гости физлица', rate: 4 },
  { id: 'npd6', label: 'НПД 6 % — платят ИП и компании', rate: 6 },
  { id: 'usn6', label: 'УСН «доходы» 6 %', rate: 6 },
  { id: 'ndfl13', label: 'НДФЛ 13–22 % — без статуса', rate: 13 },
  { id: 'custom', label: 'Своя ставка', rate: 0 },
];

export const DEFAULTS: CalculatorState = {
  price: '4000',
  loadMode: 'nights',
  nights: '18',
  loadPct: '60',
  stayLength: '2,5',
  cleaning: '1000',
  utilities: '7000',
  other: '2500',
  taxMode: 'npd4',
  customTaxRate: '6',
  touristEnabled: false,
  touristRate: '2',
  touristInPrice: false,
  highSeason: false,
  highMonths: '3',
  highPrice: '5500',
  highNights: '26',
  longRate: '38000',
  longExpenses: '2500',
  channels: DEFAULT_CHANNELS.map((channel) => ({ ...channel })),
};
