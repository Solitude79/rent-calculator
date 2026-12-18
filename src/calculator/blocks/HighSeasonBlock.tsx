import { NumberField } from '../ui/NumberField';
import {
  cardClass,
  cardCoreClass,
  checkboxClass,
  checkboxLabelClass,
} from '../ui/styles';

interface HighSeasonBlockProps {
  enabled: boolean;
  onEnabledChange: (checked: boolean) => void;
  months: string;
  onMonthsChange: (value: string) => void;
  price: string;
  onPriceChange: (value: string) => void;
  nights: string;
  onNightsChange: (value: string) => void;
}

export function HighSeasonBlock({
  enabled,
  onEnabledChange,
  months,
  onMonthsChange,
  price,
  onPriceChange,
  nights,
  onNightsChange,
}: HighSeasonBlockProps) {
  return (
    <section className={cardClass}>
      <div className={`${cardCoreClass} space-y-4 p-4 sm:p-5`}>
        <label className={checkboxLabelClass}>
          <input
            type="checkbox"
            checked={enabled}
            onChange={(event) => onEnabledChange(event.target.checked)}
            className={checkboxClass}
          />
          <span>
            Учесть высокий сезон (другая цена и загрузка в часть месяцев)
          </span>
        </label>

        {enabled ? (
          <div className="grid grid-cols-3 gap-2.5 border-t border-forest/10 pt-4 sm:gap-3">
            <NumberField
              label="Месяцев"
              value={months}
              onChange={onMonthsChange}
              inputMode="numeric"
            />
            <NumberField
              label="Цена, ₽"
              value={price}
              onChange={onPriceChange}
            />
            <NumberField
              label="Ночей/мес"
              value={nights}
              onChange={onNightsChange}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
