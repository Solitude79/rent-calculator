import { NumberField } from '../ui/NumberField';
import { cardClass, cardCoreClass, sectionTitleClass } from '../ui/styles';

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
    <section className={cardClass}>
      <div className={`${cardCoreClass} space-y-4 p-4 sm:p-5`}>
        <h2 className={sectionTitleClass}>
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
      </div>
    </section>
  );
}
