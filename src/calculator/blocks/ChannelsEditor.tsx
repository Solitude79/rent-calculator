import { formatPercent } from '../format';
import type { Channel } from '../types';
import {
  cardClass,
  cardCoreClass,
  compactInputClass,
  sectionTitleClass,
} from '../ui/styles';

interface ChannelsEditorProps {
  channels: Channel[];
  onCellChange: (index: number, field: 'share' | 'fee', value: string) => void;
  sharesSum: number;
  commission: number;
}

export function ChannelsEditor({
  channels,
  onCellChange,
  sharesSum,
  commission,
}: ChannelsEditorProps) {
  const showSumWarning = Math.round(sharesSum) !== 100 && sharesSum > 0;

  return (
    <section className={cardClass}>
      <div className={`${cardCoreClass} space-y-4 p-4 sm:p-5`}>
        <div className="space-y-1.5">
          <h2 className={sectionTitleClass}>
            Откуда брони и сколько берёт площадка
          </h2>
          <p className="text-xs leading-relaxed text-cream/55">
            Комиссия 15 % — пример. Впишите ставку из своего договора или
            личного кабинета площадки. Доля — какая часть ночей приходит через
            канал.
          </p>
        </div>

        <div className="grid grid-cols-[1fr_4.5rem_4.5rem] gap-2 border-b border-gold/15 pb-2 text-[10px] font-semibold tracking-[0.04em] whitespace-nowrap text-gold/80 uppercase">
          <span>Канал</span>
          <span className="text-right">Доля, %</span>
          <span className="text-right">Комиссия, %</span>
        </div>

        <div className="space-y-2">
          {channels.map((channel, index) => (
            <div
              key={channel.name}
              className="grid grid-cols-[1fr_4.5rem_4.5rem] items-center gap-2"
            >
              <span className="text-[13px] leading-snug text-cream/85">
                {channel.name}
              </span>
              <input
                type="text"
                inputMode="decimal"
                aria-label={`${channel.name}: доля, %`}
                value={channel.share}
                onChange={(event) =>
                  onCellChange(index, 'share', event.target.value)
                }
                className={compactInputClass}
              />
              <input
                type="text"
                inputMode="decimal"
                aria-label={`${channel.name}: комиссия, %`}
                value={channel.fee}
                onChange={(event) =>
                  onCellChange(index, 'fee', event.target.value)
                }
                className={compactInputClass}
              />
            </div>
          ))}
        </div>

        <p className="rounded-xl border border-gold/15 bg-gold/[0.06] px-3.5 py-2.5 text-[13px] leading-relaxed text-cream/65">
          Средняя комиссия:{' '}
          <strong className="font-semibold text-gold-hi">
            {formatPercent(commission * 100)}
          </strong>
          {showSumWarning ? (
            <span className="text-rose-700">
              {' '}
              · доли в сумме {formatPercent(sharesSum)}, калькулятор привёл их к
              100 %
            </span>
          ) : null}
        </p>
      </div>
    </section>
  );
}
