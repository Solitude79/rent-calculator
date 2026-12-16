import { formatPercent, formatStays } from '../format';
import type { CalculatorState } from '../types';
import { NumberField } from '../ui/NumberField';
import {
  cardClass,
  cardCoreClass,
  fieldInputClass,
  fieldLabelBaseClass,
  hintClass,
  sectionTitleClass,
} from '../ui/styles';

type BasicField =
  | 'price'
  | 'loadMode'
  | 'nights'
  | 'loadPct'
  | 'stayLength'
  | 'cleaning'
  | 'utilities'
  | 'other';

type BasicState = Pick<CalculatorState, BasicField>;

interface BasicBlockProps {
  state: BasicState;
  onFieldChange: <K extends BasicField>(
    field: K,
    value: CalculatorState[K],
  ) => void;
  nights: number;
  monthStays: number;
  loadPct: number;
}

const activeButtonClass =
  'bg-[linear-gradient(168deg,#f0d79a_0%,#c9a24c_46%,#a8832f_100%)] text-velvet-0 shadow-[0_6px_16px_-8px_rgba(201,162,76,0.9)]';
const inactiveButtonClass = 'text-cream/60 hover:text-gold-hi';
const fieldsRowClass =
  'grid gap-y-4 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-0 sm:[&>*]:row-span-3 sm:[&>*]:grid sm:[&>*]:grid-rows-subgrid';

export function BasicBlock({
  state,
  onFieldChange,
  nights,
  monthStays,
  loadPct,
}: BasicBlockProps) {
  const {
    price,
    loadMode,
    nights: nightsInput,
    loadPct: loadPctInput,
    stayLength,
    cleaning,
    utilities,
    other,
  } = state;
  const isNightsMode = loadMode === 'nights';
  const loadHint = isNightsMode
    ? `= загрузка ${formatPercent(loadPct)} от 30 ночей`
    : `= ${formatStays(nights)} ночей из 30`;

  return (
    <section className={cardClass}>
      <div className={`${cardCoreClass} space-y-4 p-4 sm:p-5`}>
        <h2 className={sectionTitleClass}>Основное</h2>

        <div className="space-y-4">
          <div className={fieldsRowClass}>
            <NumberField
              label="Цена за ночь, ₽"
              value={price}
              onChange={(value) => onFieldChange('price', value)}
            />

            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className={fieldLabelBaseClass}>Загрузка</span>
                <div className="inline-flex rounded-full border border-gold/20 bg-velvet-0/60 p-1">
                  <button
                    type="button"
                    aria-pressed={isNightsMode}
                    onClick={() => onFieldChange('loadMode', 'nights')}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-colors ${
                      isNightsMode ? activeButtonClass : inactiveButtonClass
                    }`}
                  >
                    ночей/мес
                  </button>
                  <button
                    type="button"
                    aria-pressed={!isNightsMode}
                    onClick={() => onFieldChange('loadMode', 'pct')}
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
                value={isNightsMode ? nightsInput : loadPctInput}
                onChange={(event) =>
                  onFieldChange(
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
              value={stayLength}
              onChange={(value) => onFieldChange('stayLength', value)}
              hint={`Заездов в месяц: ${formatStays(monthStays)}`}
            />

            <NumberField
              label="Уборка и бельё за заезд, ₽"
              value={cleaning}
              onChange={(value) => onFieldChange('cleaning', value)}
            />
          </div>

          <div className={fieldsRowClass}>
            <NumberField
              label="Коммунальные и интернет, ₽ в месяц"
              value={utilities}
              onChange={(value) => onFieldChange('utilities', value)}
            />

            <NumberField
              label="Прочие расходы, ₽ в месяц"
              value={other}
              onChange={(value) => onFieldChange('other', value)}
              hint="Расходники, мелкий ремонт, взносы ИП"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
