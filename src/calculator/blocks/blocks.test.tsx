import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChannelsEditor } from './ChannelsEditor';
import { HighSeasonBlock } from './HighSeasonBlock';
import { LongTermBlock } from './LongTermBlock';
import { TaxBlock } from './TaxBlock';

test('ChannelsEditor: комиссия и предупреждение о сумме долей', () => {
  const channels = [
    { name: 'Прямые', share: '20', fee: '0' },
    { name: 'Авито', share: '50', fee: '15' },
    { name: 'Суточно.ру', share: '30', fee: '15' },
  ];
  render(
    <ChannelsEditor
      channels={channels}
      onCellChange={vi.fn()}
      sharesSum={100}
      commission={0.12}
    />,
  );
  expect(screen.getByText(/Средняя комиссия:/)).toHaveTextContent('12 %');
  expect(screen.queryByText(/доли в сумме/)).not.toBeInTheDocument();
});

test('ChannelsEditor: предупреждение при сумме долей не 100', () => {
  render(
    <ChannelsEditor
      channels={[{ name: 'Авито', share: '60', fee: '15' }]}
      onCellChange={vi.fn()}
      sharesSum={60}
      commission={0.15}
    />,
  );
  expect(screen.getByText(/доли в сумме/)).toHaveTextContent('60 %');
});

test('TaxBlock: своя ставка появляется только для custom', () => {
  const props = {
    taxMode: 'npd4' as const,
    onTaxModeChange: vi.fn(),
    customTaxRate: '6',
    onCustomTaxRateChange: vi.fn(),
    touristEnabled: false,
    onTouristEnabledChange: vi.fn(),
    touristRate: '2',
    onTouristRateChange: vi.fn(),
    touristInPrice: false,
    onTouristInPriceChange: vi.fn(),
  };
  const { rerender } = render(<TaxBlock {...props} />);
  expect(
    screen.queryByLabelText('Своя ставка налога, %'),
  ).not.toBeInTheDocument();
  expect(screen.getByLabelText('Налоговый режим')).toHaveValue('npd4');
  rerender(<TaxBlock {...props} taxMode="custom" />);
  expect(screen.getByLabelText('Своя ставка налога, %')).toHaveValue('6');
});

test('TaxBlock: НДФЛ подписан с прогрессивной шкалой', () => {
  render(
    <TaxBlock
      taxMode="npd4"
      onTaxModeChange={vi.fn()}
      customTaxRate="6"
      onCustomTaxRateChange={vi.fn()}
      touristEnabled={false}
      onTouristEnabledChange={vi.fn()}
      touristRate="2"
      onTouristRateChange={vi.fn()}
      touristInPrice={false}
      onTouristInPriceChange={vi.fn()}
    />,
  );
  expect(
    screen.getByRole('option', { name: 'НДФЛ 13–22 % — без статуса' }),
  ).toBeInTheDocument();
});

test('TaxBlock: для НДФЛ поясняется прогрессивная шкала и эффективная ставка', () => {
  const props = {
    taxMode: 'npd4' as const,
    onTaxModeChange: vi.fn(),
    customTaxRate: '6',
    onCustomTaxRateChange: vi.fn(),
    touristEnabled: false,
    onTouristEnabledChange: vi.fn(),
    touristRate: '2',
    onTouristRateChange: vi.fn(),
    touristInPrice: false,
    onTouristInPriceChange: vi.fn(),
  };
  const { rerender } = render(<TaxBlock {...props} />);
  expect(
    screen.queryByText(/прогрессивной шкале НДФЛ/),
  ).not.toBeInTheDocument();
  rerender(<TaxBlock {...props} taxMode="ndfl13" />);
  expect(
    screen.getByText(
      'НДФЛ считается по прогрессивной шкале 13–22 % от годовой выручки. В итогах показывается эффективная ставка.',
    ),
  ).toBeInTheDocument();
});

test('TaxBlock: поля тур. налога появляются по чекбоксу', async () => {
  const onTouristEnabledChange = vi.fn();
  const props = {
    taxMode: 'npd4' as const,
    onTaxModeChange: vi.fn(),
    customTaxRate: '6',
    onCustomTaxRateChange: vi.fn(),
    touristEnabled: false,
    onTouristEnabledChange,
    touristRate: '2',
    onTouristRateChange: vi.fn(),
    touristInPrice: false,
    onTouristInPriceChange: vi.fn(),
  };
  const { rerender } = render(<TaxBlock {...props} />);
  await userEvent.click(
    screen.getByLabelText('Объект в реестре — платим туристический налог'),
  );
  expect(onTouristEnabledChange).toHaveBeenCalledWith(true);
  rerender(<TaxBlock {...props} touristEnabled />);
  expect(screen.getByLabelText('Ставка муниципалитета, %')).toBeInTheDocument();
  expect(
    screen.getByLabelText('Налог уже внутри цены за ночь (плачу из выручки)'),
  ).toBeInTheDocument();
});

test('HighSeasonBlock: три поля только при включённом сезоне', () => {
  const props = {
    enabled: false,
    onEnabledChange: vi.fn(),
    months: '3',
    onMonthsChange: vi.fn(),
    price: '5000',
    onPriceChange: vi.fn(),
    nights: '26',
    onNightsChange: vi.fn(),
  };
  const { rerender } = render(<HighSeasonBlock {...props} />);
  expect(screen.queryByLabelText('Месяцев')).not.toBeInTheDocument();
  rerender(<HighSeasonBlock {...props} enabled />);
  expect(screen.getByLabelText('Месяцев')).toHaveValue('3');
  expect(screen.getByLabelText('Цена, ₽')).toHaveValue('5000');
  expect(screen.getByLabelText('Ночей/мес')).toHaveValue('26');
});

test('LongTermBlock: поля и подсказка', () => {
  render(
    <LongTermBlock
      rate="35000"
      onRateChange={vi.fn()}
      expenses="2000"
      onExpensesChange={vi.fn()}
    />,
  );
  expect(screen.getByLabelText('Ставка в месяц, ₽')).toHaveValue('35000');
  expect(screen.getByLabelText('Ваши расходы в месяц, ₽')).toHaveValue('2000');
  expect(
    screen.getByText('Что остаётся на вас: взнос на ремонт, часть ЖКУ'),
  ).toBeInTheDocument();
});
