import { formatPercent, formatRub, formatStays } from '../format';
import type { ResultModel } from '../types';
import { ResultRow } from '../ui/ResultRow';
import { cardClass, cardCoreClass, dividerClass } from '../ui/styles';

interface ResultPanelProps {
  model: ResultModel;
}

export function ResultPanel({ model }: ResultPanelProps) {
  const { month, costs, annual, highMonth, highMonths, diff, breakEven } =
    model;

  const breakEvenText = Number.isFinite(breakEven)
    ? Math.ceil(breakEven).toLocaleString('ru-RU')
    : '—';
  const breakEvenValue = Number.isFinite(breakEven)
    ? `${breakEvenText} ноч./мес`
    : 'не догоняет';

  let explanation: string;
  if (month.net <= 0) {
    explanation =
      'При таких цифрах квартира работает в минус: расходы больше выручки. Проверьте цену, загрузку и долю площадок с высокой комиссией.';
  } else if (diff >= 0) {
    explanation = `Посуточная аренда приносит больше долгосрочной на ${formatRub(Math.abs(diff))} в месяц. Но это плата за работу: заселения, уборки, переписку с гостями. Если загрузка упадёт ниже ${breakEvenText} ночей в месяц, выгоднее сдавать надолго.`;
  } else {
    explanation = `Сейчас долгосрочная аренда выгоднее на ${formatRub(Math.abs(diff))} в месяц и спокойнее. Посуточная обгонит её, если продавать от ${breakEvenText} ночей в месяц или поднять цену.`;
  }

  return (
    <aside
      aria-live="polite"
      className={`${cardClass} self-start lg:sticky lg:top-6`}
    >
      <div className={`${cardCoreClass} space-y-4 p-4 sm:p-5`}>
        <h2 className="font-display text-xl leading-none text-forest">
          {model.highSeason ? 'Обычный месяц' : 'В месяц'}
        </h2>

        <div className="space-y-2">
          <ResultRow
            label={`Выручка: ${formatRub(model.price)} × ${formatStays(model.nights)} ноч.`}
            value={formatRub(month.revenue)}
          />
          <ResultRow
            label={`Комиссии площадок (${formatPercent(costs.commission * 100)})`}
            value={`− ${formatRub(month.fees)}`}
          />
          <ResultRow
            label={`Уборка и бельё (${formatStays(month.stays)} заезд.)`}
            value={`− ${formatRub(month.cleaning)}`}
          />
          <ResultRow
            label="Коммунальные и интернет"
            value={`− ${formatRub(costs.utilities)}`}
          />
          <ResultRow
            label="Прочие расходы"
            value={`− ${formatRub(costs.other)}`}
          />
          <ResultRow
            label={`Налог ${formatPercent(costs.taxRate * 100)}`}
            value={`− ${formatRub(month.tax)}`}
          />
          {costs.touristRate > 0 ? (
            <ResultRow
              label={
                costs.touristInPrice
                  ? 'Туристический налог (из выручки)'
                  : 'Туристический налог (сверху, платит гость)'
              }
              value={
                costs.touristInPrice
                  ? `− ${formatRub(month.touristTax)}`
                  : formatRub(month.touristTax)
              }
            />
          ) : null}
        </div>

        <div className={dividerClass} />

        <div className="space-y-3">
          <div className="rounded-2xl bg-forest px-4 py-5 text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-honey uppercase">
              {model.highSeason
                ? 'Чистый доход в обычный месяц'
                : 'Чистый доход в месяц'}
            </p>
            <p
              data-testid="dr-net-month"
              className="mt-2 font-display text-[32px] leading-none whitespace-nowrap text-ivory tabular-nums sm:text-[38px]"
            >
              {formatRub(month.net)}
            </p>
          </div>

          <div className="space-y-2">
            {model.highSeason ? (
              <ResultRow
                label={`Высокий сезон: ${formatRub(highMonth.net)} × ${highMonths} мес.`}
                value={formatRub(highMonth.net * highMonths)}
              />
            ) : null}

            <ResultRow
              label="Чистый доход за год"
              value={formatRub(annual.net)}
              valueTestId="dr-net-year"
              valueClassName="font-semibold text-forest"
            />

            {model.highSeason ? (
              <ResultRow
                label="В среднем в месяц"
                value={formatRub(annual.avgNet)}
              />
            ) : null}
          </div>
        </div>

        <div className={dividerClass} />

        <div className="space-y-2.5 rounded-2xl border border-forest/10 bg-ivory p-3.5">
          <ResultRow
            label="Долгосрочная аренда, чистыми в месяц"
            value={formatRub(model.longNet)}
          />
          <ResultRow
            label="Разница в месяц"
            value={`${diff >= 0 ? '+ ' : '− '}${formatRub(Math.abs(diff))}`}
            valueTestId="dr-diff"
            valueClassName={diff >= 0 ? 'text-emerald-700' : 'text-rose-700'}
          />
          <ResultRow
            label="Посуточная догоняет долгосрочную при"
            value={breakEvenValue}
          />
        </div>

        <p className="rounded-r-xl border-l-2 border-sage bg-sage/15 py-2.5 pr-3 pl-3.5 text-[13px] leading-relaxed text-forest">
          {explanation}
        </p>

        {model.npdLimitExceeded ? (
          <p className="rounded-2xl border border-rose-700/30 bg-terracotta/15 p-3.5 text-[13px] leading-relaxed text-rose-700">
            Выручка за год {formatRub(annual.revenue)} — больше лимита НПД 2,4
            млн ₽. С таким оборотом самозанятость не подходит: нужен статус ИП.
          </p>
        ) : null}

        <p className="text-[11px] leading-relaxed text-forest-muted">
          Месяц считается как 30 ночей. Ипотека, амортизация мебели и простой на
          ремонт в расчёт не входят — добавьте их в прочие расходы.
        </p>
      </div>
    </aside>
  );
}
