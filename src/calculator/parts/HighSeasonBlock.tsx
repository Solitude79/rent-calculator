import { NumberField } from './NumberField';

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
    <section className="space-y-4 rounded-xl border border-slate-200 p-4">
      <label className="flex cursor-pointer items-start gap-2 text-sm font-medium text-slate-700">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(event) => onEnabledChange(event.target.checked)}
          className="mt-0.5 h-4 w-4 accent-sky-600"
        />
        <span>
          Учесть высокий сезон (другая цена и загрузка в часть месяцев)
        </span>
      </label>

      {enabled ? (
        <div className="grid grid-cols-3 gap-3">
          <NumberField
            label="Месяцев"
            value={months}
            onChange={onMonthsChange}
            inputMode="numeric"
          />
          <NumberField label="Цена, ₽" value={price} onChange={onPriceChange} />
          <NumberField
            label="Ночей/мес"
            value={nights}
            onChange={onNightsChange}
          />
        </div>
      ) : null}
    </section>
  );
}
