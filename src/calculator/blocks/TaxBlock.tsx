import { useId } from 'react';
import { TAX_MODES } from '../defaults';
import type { TaxModeId } from '../types';
import { NumberField } from '../ui/NumberField';
import {
  cardClass,
  cardCoreClass,
  checkboxClass,
  checkboxLabelClass,
  fieldLabelClass,
  sectionTitleClass,
  selectClass,
} from '../ui/styles';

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
    <section className={cardClass}>
      <div className={`${cardCoreClass} space-y-4 p-4 sm:p-5`}>
        <h2 className={sectionTitleClass}>Налоги</h2>

        <div>
          <label htmlFor={selectId} className={fieldLabelClass}>
            Налоговый режим
          </label>
          <div className="relative">
            <select
              id={selectId}
              value={taxMode}
              onChange={(event) => onTaxModeChange(event.target.value)}
              className={selectClass}
            >
              {TAX_MODES.map((mode) => (
                <option key={mode.id} value={mode.id}>
                  {mode.label}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 8"
              className="pointer-events-none absolute top-1/2 right-4 h-2 w-3 -translate-y-1/2 fill-none stroke-forest stroke-[1.5]"
            >
              <path
                d="M1 1.5 6 6.5l5-5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {taxMode === 'custom' ? (
          <NumberField
            label="Своя ставка налога, %"
            value={customTaxRate}
            onChange={onCustomTaxRateChange}
          />
        ) : null}

        <p className="text-xs leading-relaxed text-forest-muted">
          Налог считается со всей выручки: при НПД и УСН «доходы» расходы базу
          не уменьшают.
        </p>

        {taxMode === 'ndfl13' ? (
          <p className="text-xs leading-relaxed text-forest-muted">
            НДФЛ считается по прогрессивной шкале 13–22 % от годовой выручки. В
            итогах показывается эффективная ставка.
          </p>
        ) : null}

        <div className="space-y-3">
          <label className={checkboxLabelClass}>
            <input
              type="checkbox"
              checked={touristEnabled}
              onChange={(event) => onTouristEnabledChange(event.target.checked)}
              className={checkboxClass}
            />
            <span>Объект в реестре — платим туристический налог</span>
          </label>

          {touristEnabled ? (
            <div className="space-y-3 rounded-2xl border border-forest/10 bg-ivory p-3.5">
              <NumberField
                label="Ставка муниципалитета, %"
                value={touristRate}
                onChange={onTouristRateChange}
                hint="В 2026 году — не больше 2 %, минимум 100 ₽ за ночь"
              />
              <label className={checkboxLabelClass}>
                <input
                  type="checkbox"
                  checked={touristInPrice}
                  onChange={(event) =>
                    onTouristInPriceChange(event.target.checked)
                  }
                  className={checkboxClass}
                />
                <span>Налог уже внутри цены за ночь (плачу из выручки)</span>
              </label>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
