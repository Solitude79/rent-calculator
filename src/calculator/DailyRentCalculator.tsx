import { useState } from 'react';
import { BasicBlock } from './blocks/BasicBlock';
import { ChannelsEditor } from './blocks/ChannelsEditor';
import { HighSeasonBlock } from './blocks/HighSeasonBlock';
import { LongTermBlock } from './blocks/LongTermBlock';
import { ResultPanel } from './blocks/ResultPanel';
import { TaxBlock } from './blocks/TaxBlock';
import { DEFAULTS } from './defaults';
import { buildResult } from './model';
import { parseNumber } from './parse';
import type { CalculatorState, TaxModeId } from './types';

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

        <BasicBlock
          state={state}
          onFieldChange={setField}
          nights={model.nights}
          monthStays={model.month.stays}
          loadPct={model.loadPct}
        />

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
