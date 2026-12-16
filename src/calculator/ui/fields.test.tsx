import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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
