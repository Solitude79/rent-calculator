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
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl leading-none text-cream">
            {model.highSeason ? 'Обычный месяц' : 'В месяц'}
          </h2>
          <span
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-3.5 shrink-0 text-gold"
          >
            <path
              fill="currentColor"
              d="M8 0c.6 4.7 3.3 7.4 8 8-4.7.6-7.4 3.3-8 8-.6-4.7-3.3-7.4-8-8 4.7-.6 7.4-3.3 8-8Z"
            />
          </svg>
        </div>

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
          <div className="rounded-2xl border border-gold/20 bg-[radial-gradient(120%_140%_at_50%_0%,rgba(201,162,76,0.16),rgba(4,21,15,0.28)_60%)] px-4 py-4 text-center">
            <p className="text-[10px] font-semibold tracking-[0.24em] text-gold uppercase">
              {model.highSeason
                ? 'Чистый доход в обычный месяц'
                : 'Чистый доход в месяц'}
            </p>
            <p
              data-testid="dr-net-month"
              className="dr-foil mt-2 font-display text-[32px] leading-none whitespace-nowrap tabular-nums sm:text-[38px]"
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
              valueClassName="font-semibold text-gold-hi"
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

        <div className="space-y-2.5 rounded-2xl border border-gold/15 bg-velvet-0/35 p-3.5">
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

        <p className="rounded-r-xl border-l-2 border-gold/50 bg-gold/[0.05] py-2.5 pr-3 pl-3.5 text-[13px] leading-relaxed text-cream/70">
          {explanation}
        </p>

        {model.npdLimitExceeded ? (
          <p className="rounded-2xl border border-rose-700/40 bg-rose-700/10 p-3.5 text-[13px] leading-relaxed text-rose-700">
            Выручка за год {formatRub(annual.revenue)} — больше лимита НПД 2,4
            млн ₽. С таким оборотом самозанятость не подходит: нужен статус ИП.
          </p>
        ) : null}

        <p className="text-[11px] leading-relaxed text-cream/45">
          Месяц считается как 30 ночей. Ипотека, амортизация мебели и простой на
          ремонт в расчёт не входят — добавьте их в прочие расходы.
        </p>
      </div>
    </aside>
  );
}
