import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChannelsEditor } from './ChannelsEditor';
import { NumberField } from './NumberField';
import { ResultRow } from './ResultRow';

test('NumberField показывает подпись, значение и подсказку', async () => {
  const onChange = vi.fn();
  render(
    <NumberField
      label="Цена за ночь, ₽"
      value="3500"
      onChange={onChange}
      hint="подсказка"
    />,
  );
  const input = screen.getByLabelText('Цена за ночь, ₽');
  expect(input).toHaveValue('3500');
  expect(screen.getByText('подсказка')).toBeInTheDocument();
  await userEvent.type(input, '1');
  expect(onChange).toHaveBeenCalled();
});

test('ResultRow рисует подпись и значение', () => {
  render(<ResultRow label="Прочие расходы" value="− 2 000 ₽" />);
  expect(screen.getByText('Прочие расходы')).toBeInTheDocument();
  expect(screen.getByText('− 2 000 ₽')).toBeInTheDocument();
});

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
