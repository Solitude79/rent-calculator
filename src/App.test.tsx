import { render, screen } from '@testing-library/react';
import App from './App';

test('показывает заголовок страницы', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', {
      level: 1,
      name: 'Калькулятор посуточной аренды квартир',
    }),
  ).toBeInTheDocument();
});

test('показывает логотип бренда', () => {
  render(<App />);
  expect(screen.getByRole('img', { name: 'juls apart.' })).toHaveAttribute(
    'src',
    expect.stringContaining('icons/juls-apart-logo-color.svg'),
  );
});

test('рендерит калькулятор', () => {
  render(<App />);
  expect(screen.getByTestId('daily-rent-calculator')).toBeInTheDocument();
});
