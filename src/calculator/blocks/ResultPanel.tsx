import { formatPercent, formatRub, formatStays } from '../format';
import type { ResultModel } from '../types';
import { ResultRow } from '../ui/ResultRow';
import { cardClass, cardCoreClass, dividerClass } from '../ui/styles';

interface ResultPanelProps {
  model: ResultModel;
}

export function ResultPanel({ model }: ResultPanelProps) {
  const { costs, annual, highMonth, highMonths, diff, breakEven } = model;

  const hasHighSeason = model.highSeason && highMonths > 0;
  const allYearHighSeason = model.highSeason && highMonths === 12;
  const displayedMonth = allYearHighSeason ? highMonth : model.month;
  const breakEvenText = Number.isFinite(breakEven)
    ? Math.ceil(breakEven).toLocaleString('ru-RU')
    : '—';
  const breakEvenLabel = hasHighSeason
    ? 'Порог в обычный месяц'
    : 'Посуточная догоняет долгосрочную при';
  const breakEvenValue = allYearHighSeason
    ? 'не применяется'
    : Number.isFinite(breakEven)
      ? `${breakEvenText} ноч./мес`
      : 'не догоняет';

  let explanation: string;
  if (annual.avgNet <= 0) {
    explanation =
      'В среднем квартира работает в минус: расходы больше выручки. Проверьте цену, загрузку и долю площадок с высокой комиссией.';
  } else if (allYearHighSeason) {
    explanation =
      diff >= 0
        ? `Высокий сезон выбран на все 12 месяцев, поэтому обычных месяцев нет. Посуточная аренда приносит больше долгосрочной на ${formatRub(Math.abs(diff))} в месяц.`
        : `Высокий сезон выбран на все 12 месяцев, поэтому обычных месяцев нет. Посуточная аренда пока уступает долгосрочной на ${formatRub(Math.abs(diff))} в месяц — проверьте цену и загрузку в сезон.`;
  } else if (breakEven === 0) {
    explanation =
      diff >= 0
        ? `Посуточная аренда выгоднее долгосрочной даже при нулевой загрузке${hasHighSeason ? ' в обычные месяцы — высокий сезон перекрывает разницу' : ''}.`
        : `Сейчас долгосрочная аренда выгоднее на ${formatRub(Math.abs(diff))} в месяц. Дополнительные ночи не увеличивают доход — проверьте цену, расходы и настройки сезона.`;
  } else if (diff >= 0) {
    const condition = hasHighSeason
      ? `Если в обычные месяцы загрузка упадёт ниже ${breakEvenText} ночей, выгоднее сдавать надолго.`
      : `Если загрузка упадёт ниже ${breakEvenText} ночей в месяц, выгоднее сдавать надолго.`;
    explanation = `Посуточная аренда приносит больше долгосрочной на ${formatRub(Math.abs(diff))} в месяц. Но это плата за работу: заселения, уборки, переписку с гостями. ${condition}`;
  } else {
    const condition = hasHighSeason
      ? `Посуточная обгонит её, если в обычные месяцы продавать от ${breakEvenText} ночей или поднять цену.`
      : `Посуточная обгонит её, если продавать от ${breakEvenText} ночей в месяц или поднять цену.`;
    explanation = `Сейчас долгосрочная аренда выгоднее на ${formatRub(Math.abs(diff))} в месяц и спокойнее. ${condition}`;
  }

  return (
    <aside
      aria-live="polite"
      className={`${cardClass} self-start lg:sticky lg:top-6`}
    >
      <div className={`${cardCoreClass} space-y-4 p-4 sm:p-5`}>
        <h2 className="font-display text-xl leading-none text-forest">
          {allYearHighSeason
            ? 'Высокий сезон'
            : hasHighSeason
              ? 'Обычный месяц'
              : 'В месяц'}
        </h2>

        {model.npdLimitExceeded ? (
          <div
            role="alert"
            data-testid="dr-npd-limit-warning"
            className="rounded-2xl border-2 border-rose-700/45 bg-terracotta/20 p-4 text-[13px] leading-relaxed text-rose-700"
          >
            <p className="text-sm font-semibold">
              НПД применять нельзя — результат недействителен
            </p>
            <p className="mt-1.5">
              Выручка за год {formatRub(annual.revenue)} — больше лимита НПД 2,4
              млн ₽. С таким оборотом самозанятость не подходит: нужен статус ИП
              или другой налоговый режим.
            </p>
            <p className="mt-1.5">
              Налог в расчёте всё ещё посчитан по ставке НПД{' '}
              {formatPercent(costs.taxRate * 100)}. Выберите НДФЛ или УСН, чтобы
              увидеть корректные цифры.
            </p>
          </div>
        ) : null}

        <div className="space-y-2">
          <ResultRow
            label={
              allYearHighSeason
                ? 'Выручка за месяц'
                : `Выручка: ${formatRub(model.price)} × ${formatStays(model.nights)} ноч.`
            }
            value={formatRub(displayedMonth.revenue)}
          />
          <ResultRow
            label={`Комиссии площадок (${formatPercent(costs.commission * 100)})`}
            value={`− ${formatRub(displayedMonth.fees)}`}
          />
          <ResultRow
            label={`Уборка и бельё (${formatStays(displayedMonth.stays)} заезд.)`}
            value={`− ${formatRub(displayedMonth.cleaning)}`}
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
            value={`− ${formatRub(displayedMonth.tax)}`}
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
                  ? `− ${formatRub(displayedMonth.touristTax)}`
                  : formatRub(displayedMonth.touristTax)
              }
            />
          ) : null}
        </div>

        <div className={dividerClass} />

        <div className="space-y-3">
          <div className="rounded-2xl bg-forest px-4 py-5 text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-honey uppercase">
              {allYearHighSeason
                ? 'Чистый доход в высокий сезон'
                : hasHighSeason
                  ? 'Чистый доход в обычный месяц'
                  : 'Чистый доход в месяц'}
            </p>
            <p
              data-testid="dr-net-month"
              className="mt-2 font-display text-[32px] leading-none whitespace-nowrap text-ivory tabular-nums sm:text-[38px]"
            >
              {formatRub(displayedMonth.net)}
            </p>
          </div>

          <div className="space-y-2">
            {hasHighSeason && !allYearHighSeason ? (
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

            {hasHighSeason && !allYearHighSeason ? (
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
          <ResultRow label={breakEvenLabel} value={breakEvenValue} />
        </div>

        <p className="rounded-r-xl border-l-2 border-sage bg-sage/15 py-2.5 pr-3 pl-3.5 text-[13px] leading-relaxed text-forest">
          {explanation}
        </p>

        <p className="text-[11px] leading-relaxed text-forest-muted">
          Месяц считается как 30 ночей. Ипотека, амортизация мебели и простой на
          ремонт в расчёт не входят — добавьте их в прочие расходы.
        </p>
      </div>
    </aside>
  );
}
