import { render, screen } from '@testing-library/react';
import { DEFAULTS } from '../defaults';
import { buildResult } from '../model';
import { ResultPanel } from './ResultPanel';

const model = () => buildResult(DEFAULTS);

test('дефолтные цифры в панели', () => {
  render(<ResultPanel model={model()} />);
  expect(screen.getByTestId('dr-net-month')).toHaveTextContent('43 780 ₽');
  expect(screen.getByTestId('dr-net-year')).toHaveTextContent('525 360 ₽');
  expect(screen.getByTestId('dr-diff')).toHaveTextContent('+ 9 800 ₽');
  expect(screen.getByTestId('dr-diff')).toHaveClass('text-emerald-700');
  expect(screen.getByText('15 ноч./мес')).toBeInTheDocument();
  expect(screen.getByText('Выручка: 4 000 ₽ × 18 ноч.')).toBeInTheDocument();
  expect(screen.getByText('Комиссии площадок (12 %)')).toBeInTheDocument();
  expect(screen.getByText('Уборка и бельё (7,2 заезд.)')).toBeInTheDocument();
});

test('отрицательная разница — красная и с минусом', () => {
  const m = buildResult({ ...DEFAULTS, longRate: '60000' });
  render(<ResultPanel model={m} />);
  expect(screen.getByTestId('dr-diff')).toHaveTextContent('− ');
  expect(screen.getByTestId('dr-diff')).toHaveClass('text-rose-700');
  expect(
    screen.getByText(/Сейчас долгосрочная аренда выгоднее/),
  ).toBeInTheDocument();
});

test('тур. налог сверху и в цене подписан по-разному', () => {
  const { rerender } = render(
    <ResultPanel model={buildResult({ ...DEFAULTS, touristEnabled: true })} />,
  );
  expect(
    screen.getByText('Туристический налог (сверху, платит гость)'),
  ).toBeInTheDocument();
  rerender(
    <ResultPanel
      model={buildResult({
        ...DEFAULTS,
        touristEnabled: true,
        touristInPrice: true,
      })}
    />,
  );
  expect(
    screen.getByText('Туристический налог (из выручки)'),
  ).toBeInTheDocument();
});

test('высокий сезон показывает обычный месяц, сезон, среднее', () => {
  const m = buildResult({
    ...DEFAULTS,
    highSeason: true,
    highMonths: '3',
    highPrice: '5500',
    highNights: '26',
  });
  render(<ResultPanel model={m} />);
  expect(screen.getByText('Обычный месяц')).toBeInTheDocument();
  expect(screen.getByText('Чистый доход в обычный месяц')).toBeInTheDocument();
  expect(
    screen.getByText('Высокий сезон: 100 220 ₽ × 3 мес.'),
  ).toBeInTheDocument();
  expect(screen.getByText('В среднем в месяц')).toBeInTheDocument();
  expect(screen.getByText('Порог в обычный месяц')).toBeInTheDocument();
  expect(screen.getByText('8 ноч./мес')).toBeInTheDocument();
  expect(
    screen.getByText(/Если в обычные месяцы загрузка упадёт ниже 8 ночей/),
  ).toBeInTheDocument();
});

test('высокий сезон покрывает разницу — порог 0 без «ниже 0»', () => {
  const m = buildResult({
    ...DEFAULTS,
    highSeason: true,
    highMonths: '3',
    highPrice: '20000',
    highNights: '26',
  });
  render(<ResultPanel model={m} />);
  expect(screen.getByText('0 ноч./мес')).toBeInTheDocument();
  expect(
    screen.getByText(/выгоднее долгосрочной даже при нулевой загрузке/),
  ).toBeInTheDocument();
  expect(screen.queryByText(/ниже 0 ночей/)).not.toBeInTheDocument();
});

test('весь год высокий сезон — порог не применяется', () => {
  const m = buildResult({
    ...DEFAULTS,
    highSeason: true,
    highMonths: '12',
    highPrice: '5500',
    highNights: '26',
  });
  render(<ResultPanel model={m} />);
  expect(
    screen.getByRole('heading', { name: 'Высокий сезон' }),
  ).toBeInTheDocument();
  expect(screen.queryByText('Обычный месяц')).not.toBeInTheDocument();
  expect(screen.getByText('Чистый доход в высокий сезон')).toBeInTheDocument();
  expect(screen.getByTestId('dr-net-month')).toHaveTextContent('100 220 ₽');
  expect(
    screen.queryByText(/Высокий сезон: .* × 12 мес\./),
  ).not.toBeInTheDocument();
  expect(screen.getByText('Порог в обычный месяц')).toBeInTheDocument();
  expect(screen.getByText('не применяется')).toBeInTheDocument();
  expect(
    screen.getByText(/Высокий сезон выбран на все 12 месяцев/),
  ).toBeInTheDocument();
});

test('минус и лимит НПД', () => {
  const negative = buildResult({
    ...DEFAULTS,
    price: '100',
    nights: '0',
  });
  const { rerender } = render(<ResultPanel model={negative} />);
  expect(screen.getByText(/работает в минус/)).toBeInTheDocument();
  rerender(
    <ResultPanel
      model={buildResult({
        ...DEFAULTS,
        price: '10000',
        nights: '30',
      })}
    />,
  );
  expect(screen.getByText(/больше лимита НПД 2,4 млн/)).toBeInTheDocument();
});

test('превышение лимита НПД — заметное предупреждение о недействительности результата', () => {
  const overLimit = buildResult({
    ...DEFAULTS,
    price: '10000',
    loadMode: 'nights',
    nights: '30',
  });
  const { rerender } = render(<ResultPanel model={buildResult(DEFAULTS)} />);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();

  rerender(<ResultPanel model={overLimit} />);
  const warning = screen.getByRole('alert');
  expect(warning).toHaveTextContent(
    'НПД применять нельзя — результат недействителен',
  );
  expect(warning).toHaveTextContent('больше лимита НПД 2,4 млн ₽');
  expect(warning).toHaveTextContent(
    'Налог в расчёте всё ещё посчитан по ставке НПД 4 %. Выберите НДФЛ или УСН, чтобы увидеть корректные цифры.',
  );
  expect(screen.getByTestId('dr-net-month')).toHaveTextContent('230 500 ₽');
  expect(screen.getByTestId('dr-net-year')).toHaveTextContent('2 766 000 ₽');
});

test('предупреждение о лимите НПД не показывается на УСН', () => {
  const m = buildResult({
    ...DEFAULTS,
    taxMode: 'usn6',
    price: '10000',
    loadMode: 'nights',
    nights: '30',
  });
  render(<ResultPanel model={m} />);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

test('НДФЛ показывает эффективную ставку и налог по шкале', () => {
  const m = buildResult({
    ...DEFAULTS,
    taxMode: 'ndfl13',
    price: '10000',
    loadMode: 'nights',
    nights: '30',
  });
  render(<ResultPanel model={m} />);
  expect(screen.getByText('Налог 13,7 %')).toBeInTheDocument();
  expect(screen.getByText('− 41 000 ₽')).toBeInTheDocument();
  expect(screen.getByTestId('dr-net-month')).toHaveTextContent('201 500 ₽');
});

test('бесконечная окупаемость — «не догоняет»', () => {
  render(<ResultPanel model={buildResult({ ...DEFAULTS, price: '100' })} />);
  expect(screen.getByText('не догоняет')).toBeInTheDocument();
});
