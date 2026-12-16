import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DailyRentCalculator } from './DailyRentCalculator';

test('дефолтное состояние даёт эталонный результат', () => {
  render(<DailyRentCalculator />);
  expect(screen.getByTestId('daily-rent-calculator')).toBeInTheDocument();
  expect(screen.getByTestId('dr-net-month')).toHaveTextContent('38 440 ₽');
  expect(screen.getByTestId('dr-net-year')).toHaveTextContent('461 280 ₽');
  expect(screen.getByText('= загрузка 60 % от 30 ночей')).toBeInTheDocument();
  expect(screen.getByText('Заездов в месяц: 7,2')).toBeInTheDocument();
});

test('переключение в % сохраняет 18 ночей и результат', async () => {
  render(<DailyRentCalculator />);
  await userEvent.click(screen.getByRole('button', { name: '%' }));
  expect(screen.getByLabelText('Загрузка, %')).toHaveValue('60');
  expect(screen.getByText('= 18 ночей из 30')).toBeInTheDocument();
  expect(screen.getByTestId('dr-net-month')).toHaveTextContent('38 440 ₽');
});

test('изменение цены пересчитывает результат', async () => {
  render(<DailyRentCalculator />);
  const price = screen.getByLabelText('Цена за ночь, ₽');
  await userEvent.clear(price);
  await userEvent.type(price, '7000');
  expect(screen.getByTestId('dr-net-month')).toHaveTextContent('91 360 ₽');
});
