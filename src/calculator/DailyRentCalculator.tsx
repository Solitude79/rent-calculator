import { useState } from 'react';
import { DEFAULTS } from './defaults';
import { formatPercent, formatStays } from './format';
import { buildResult } from './model';
import { parseNumber } from './parse';
import { ChannelsEditor } from './parts/ChannelsEditor';
import { HighSeasonBlock } from './parts/HighSeasonBlock';
import { LongTermBlock } from './parts/LongTermBlock';
import { NumberField } from './parts/NumberField';
import { ResultPanel } from './parts/ResultPanel';
import { TaxBlock } from './parts/TaxBlock';
import type { CalculatorState, TaxModeId } from './types';

const inputClass =
  'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500';

const activeButtonClass = 'border-sky-600 bg-sky-600 text-white';
const inactiveButtonClass = 'border-slate-300 text-slate-700';

export function DailyRentCalculator() {
  const [state, setState] = useState<CalculatorState>(() => ({
    ...DEFAULTS,
    channels: DEFAULTS.channels.map((channel) => ({ ...channel })),
  }));

  function setField<K extends keyof CalculatorState>(
    field: K,
    value: CalculatorState[K],
  ) {
    setState((prev) => ({ ...prev, [field]: value }));
  }

  function handleChannelChange(
    index: number,
    field: 'share' | 'fee',
    value: string,
  ) {
    setState((prev) => ({
      ...prev,
      channels: prev.channels.map((channel, channelIndex) =>
        channelIndex === index ? { ...channel, [field]: value } : channel,
      ),
    }));
  }

  const model = buildResult(state);
  const sharesSum = state.channels.reduce(
    (sum, channel) => sum + parseNumber(channel.share),
    0,
  );

  const isNightsMode = state.loadMode === 'nights';
  const loadHint = isNightsMode
    ? `= загрузка ${formatPercent(model.loadPct)} от 30 ночей`
    : `= ${formatStays(model.nights)} ночей из 30`;

  return (
    <div
      className="grid gap-6 lg:grid-cols-2"
      data-testid="daily-rent-calculator"
    >
      <div className="space-y-5">
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          Цифры по умолчанию — пример однокомнатной квартиры, замените своими.
        </p>

        <section className="space-y-4 rounded-xl border border-slate-200 p-4">
          <h2 className="text-base font-semibold text-slate-900">Основное</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField
              label="Цена за ночь, ₽"
              value={state.price}
              onChange={(value) => setField('price', value)}
            />

            <div>
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-slate-700">
                  Загрузка
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-pressed={isNightsMode}
                    onClick={() => setField('loadMode', 'nights')}
                    className={`rounded-lg border px-2.5 py-2 text-sm whitespace-nowrap ${
                      isNightsMode ? activeButtonClass : inactiveButtonClass
                    }`}
                  >
                    ночей/мес
                  </button>
                  <button
                    type="button"
                    aria-pressed={!isNightsMode}
                    onClick={() => setField('loadMode', 'pct')}
                    className={`rounded-lg border px-2.5 py-2 text-sm whitespace-nowrap ${
                      isNightsMode ? inactiveButtonClass : activeButtonClass
                    }`}
                  >
                    %
                  </button>
                </div>
              </div>
              <input
                type="text"
                inputMode="decimal"
                aria-label={
                  isNightsMode ? 'Занятых ночей в месяц' : 'Загрузка, %'
                }
                value={isNightsMode ? state.nights : state.loadPct}
                onChange={(event) =>
                  setField(
                    isNightsMode ? 'nights' : 'loadPct',
                    event.target.value,
                  )
                }
                className={inputClass}
              />
              <p className="mt-1 text-xs text-slate-500">{loadHint}</p>
            </div>

            <NumberField
              label="Средний срок проживания, ночей"
              value={state.stayLength}
              onChange={(value) => setField('stayLength', value)}
              hint={`Заездов в месяц: ${formatStays(model.month.stays)}`}
            />

            <NumberField
              label="Уборка и бельё за заезд, ₽"
              value={state.cleaning}
              onChange={(value) => setField('cleaning', value)}
            />

            <NumberField
              label="Коммунальные и интернет, ₽ в месяц"
              value={state.utilities}
              onChange={(value) => setField('utilities', value)}
            />

            <NumberField
              label="Прочие расходы, ₽ в месяц"
              value={state.other}
              onChange={(value) => setField('other', value)}
              hint="Расходники, мелкий ремонт, взносы ИП"
            />
          </div>
        </section>

        <ChannelsEditor
          channels={state.channels}
          onCellChange={handleChannelChange}
          sharesSum={sharesSum}
          commission={model.costs.commission}
        />

        <TaxBlock
          taxMode={state.taxMode}
          onTaxModeChange={(value) => setField('taxMode', value as TaxModeId)}
          customTaxRate={state.customTaxRate}
          onCustomTaxRateChange={(value) => setField('customTaxRate', value)}
          touristEnabled={state.touristEnabled}
          onTouristEnabledChange={(checked) =>
            setField('touristEnabled', checked)
          }
          touristRate={state.touristRate}
          onTouristRateChange={(value) => setField('touristRate', value)}
          touristInPrice={state.touristInPrice}
          onTouristInPriceChange={(checked) =>
            setField('touristInPrice', checked)
          }
        />

        <HighSeasonBlock
          enabled={state.highSeason}
          onEnabledChange={(checked) => setField('highSeason', checked)}
          months={state.highMonths}
          onMonthsChange={(value) => setField('highMonths', value)}
          price={state.highPrice}
          onPriceChange={(value) => setField('highPrice', value)}
          nights={state.highNights}
          onNightsChange={(value) => setField('highNights', value)}
        />

        <LongTermBlock
          rate={state.longRate}
          onRateChange={(value) => setField('longRate', value)}
          expenses={state.longExpenses}
          onExpensesChange={(value) => setField('longExpenses', value)}
        />
      </div>

      <ResultPanel model={model} />
    </div>
  );
}
