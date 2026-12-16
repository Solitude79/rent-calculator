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
import {
  cardClass,
  cardCoreClass,
  fieldInputClass,
  fieldLabelBaseClass,
  hintClass,
  sectionTitleClass,
} from './parts/styles';
import { TaxBlock } from './parts/TaxBlock';
import type { CalculatorState, TaxModeId } from './types';

const activeButtonClass =
  'bg-[linear-gradient(168deg,#f0d79a_0%,#c9a24c_46%,#a8832f_100%)] text-velvet-0 shadow-[0_6px_16px_-8px_rgba(201,162,76,0.9)]';
const inactiveButtonClass = 'text-cream/60 hover:text-gold-hi';
const fieldsRowClass =
  'grid gap-y-4 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-0 sm:[&>*]:row-span-3 sm:[&>*]:grid sm:[&>*]:grid-rows-subgrid';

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
        <p className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/[0.08] p-4 text-[13px] leading-relaxed text-gold-hi">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="mt-0.5 size-4 shrink-0 text-gold"
          >
            <path
              fill="currentColor"
              d="M8 0c.6 4.7 3.3 7.4 8 8-4.7.6-7.4 3.3-8 8-.6-4.7-3.3-7.4-8-8 4.7-.6 7.4-3.3 8-8Z"
            />
          </svg>
          <span>
            Цифры по умолчанию — пример однокомнатной квартиры, замените своими.
          </span>
        </p>

        <section className={cardClass}>
          <div className={`${cardCoreClass} space-y-4 p-4 sm:p-5`}>
            <h2 className={sectionTitleClass}>Основное</h2>

            <div className="space-y-4">
              <div className={fieldsRowClass}>
                <NumberField
                  label="Цена за ночь, ₽"
                  value={state.price}
                  onChange={(value) => setField('price', value)}
                />

                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className={fieldLabelBaseClass}>Загрузка</span>
                    <div className="inline-flex rounded-full border border-gold/20 bg-velvet-0/60 p-1">
                      <button
                        type="button"
                        aria-pressed={isNightsMode}
                        onClick={() => setField('loadMode', 'nights')}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-colors ${
                          isNightsMode ? activeButtonClass : inactiveButtonClass
                        }`}
                      >
                        ночей/мес
                      </button>
                      <button
                        type="button"
                        aria-pressed={!isNightsMode}
                        onClick={() => setField('loadMode', 'pct')}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-colors ${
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
                    autoComplete="off"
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
                    className={fieldInputClass}
                  />
                  <p className={hintClass}>{loadHint}</p>
                </div>
              </div>

              <div className={fieldsRowClass}>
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
              </div>

              <div className={fieldsRowClass}>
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
            </div>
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
