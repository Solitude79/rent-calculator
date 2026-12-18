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
        <p className="flex items-start gap-3 rounded-2xl border border-honey/60 bg-honey/25 p-4 text-[13px] leading-relaxed text-forest">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="mt-0.5 size-4 shrink-0 text-forest"
          >
            <circle
              cx="8"
              cy="8"
              r="6.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M8 7.2v3.6"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="8" cy="5" r="0.9" fill="currentColor" />
          </svg>
          <span>
            Цифры по умолчанию — пример однокомнатной квартиры, замените своими.
          </span>
        </p>

        <div id="basic" className="scroll-mt-6">
          <BasicBlock
            state={state}
            onFieldChange={setField}
            nights={model.nights}
            monthStays={model.month.stays}
            loadPct={model.loadPct}
          />
        </div>

        <div id="channels" className="scroll-mt-6">
          <ChannelsEditor
            channels={state.channels}
            onCellChange={handleChannelChange}
            sharesSum={sharesSum}
            commission={model.costs.commission}
          />
        </div>

        <div id="taxes" className="scroll-mt-6">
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
        </div>

        <div id="high-season" className="scroll-mt-6">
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
        </div>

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
