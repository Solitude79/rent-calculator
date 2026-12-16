import { NumberField } from './NumberField';

interface LongTermBlockProps {
  rate: string;
  onRateChange: (value: string) => void;
  expenses: string;
  onExpensesChange: (value: string) => void;
}

export function LongTermBlock({
  rate,
  onRateChange,
  expenses,
  onExpensesChange,
}: LongTermBlockProps) {
  return (
    <section className="space-y-4 rounded-xl border border-slate-200 p-4">
      <h2 className="text-base font-semibold text-slate-900">
        Для сравнения: долгосрочная аренда
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberField
          label="Ставка в месяц, ₽"
          value={rate}
          onChange={onRateChange}
        />
        <NumberField
          label="Ваши расходы в месяц, ₽"
          value={expenses}
          onChange={onExpensesChange}
          hint="Что остаётся на вас: взнос на ремонт, часть ЖКУ"
        />
      </div>
    </section>
  );
}
