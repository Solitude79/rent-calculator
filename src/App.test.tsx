import { render, screen, within } from '@testing-library/react';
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

test('показывает навигацию по разделам калькулятора', () => {
  render(<App />);
  expect(
    screen.getByText(
      'Чистый доход от посуточной аренды — с каналами, налогами и сезоном.',
    ),
  ).toBeInTheDocument();

  const nav = screen.getByRole('navigation', {
    name: 'Разделы калькулятора',
  });
  const links = within(nav).getAllByRole('link');
  expect(links).toHaveLength(4);

  for (const [label, href] of [
    ['Цена и загрузка', '#basic'],
    ['Каналы и комиссии', '#channels'],
    ['Налоги', '#taxes'],
    ['Высокий сезон', '#high-season'],
  ]) {
    expect(within(nav).getByRole('link', { name: label })).toHaveAttribute(
      'href',
      href,
    );
    expect(document.querySelector(href)).toBeInTheDocument();
  }
});

test('рендерит калькулятор', () => {
  render(<App />);
  expect(screen.getByTestId('daily-rent-calculator')).toBeInTheDocument();
});
