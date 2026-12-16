import { useId } from 'react';
import { TAX_MODES } from '../defaults';
import type { TaxModeId } from '../types';
import { NumberField } from './NumberField';

interface TaxBlockProps {
  taxMode: TaxModeId;
  onTaxModeChange: (value: string) => void;
  customTaxRate: string;
  onCustomTaxRateChange: (value: string) => void;
  touristEnabled: boolean;
  onTouristEnabledChange: (checked: boolean) => void;
  touristRate: string;
  onTouristRateChange: (value: string) => void;
  touristInPrice: boolean;
  onTouristInPriceChange: (checked: boolean) => void;
}

export function TaxBlock({
  taxMode,
  onTaxModeChange,
  customTaxRate,
  onCustomTaxRateChange,
  touristEnabled,
  onTouristEnabledChange,
  touristRate,
  onTouristRateChange,
  touristInPrice,
  onTouristInPriceChange,
}: TaxBlockProps) {
  const selectId = useId();

  return (
    <section className="space-y-4 rounded-xl border border-slate-200 p-4">
      <h2 className="text-base font-semibold text-slate-900">Налоги</h2>

      <div>
        <label
          htmlFor={selectId}
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Налоговый режим
        </label>
        <select
          id={selectId}
          value={taxMode}
          onChange={(event) => onTaxModeChange(event.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:outline-none"
        >
          {TAX_MODES.map((mode) => (
            <option key={mode.id} value={mode.id}>
              {mode.label}
            </option>
          ))}
        </select>
      </div>

      {taxMode === 'custom' ? (
        <NumberField
          label="Своя ставка налога, %"
          value={customTaxRate}
          onChange={onCustomTaxRateChange}
        />
      ) : null}

      <p className="text-xs text-slate-500">
        Налог считается со всей выручки: при НПД и УСН «доходы» расходы базу не
        уменьшают.
      </p>

      <div className="space-y-3">
        <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={touristEnabled}
            onChange={(event) => onTouristEnabledChange(event.target.checked)}
            className="mt-0.5 h-4 w-4 accent-sky-600"
          />
          <span>Объект в реестре — платим туристический налог</span>
        </label>

        {touristEnabled ? (
          <>
            <NumberField
              label="Ставка муниципалитета, %"
              value={touristRate}
              onChange={onTouristRateChange}
              hint="В 2026 году — не больше 2 %, минимум 100 ₽ за ночь"
            />
            <label className="flex cursor-pointer items-start gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={touristInPrice}
                onChange={(event) =>
                  onTouristInPriceChange(event.target.checked)
                }
                className="mt-0.5 h-4 w-4 accent-sky-600"
              />
              <span>Налог уже внутри цены за ночь (плачу из выручки)</span>
            </label>
          </>
        ) : null}
      </div>
    </section>
  );
}
