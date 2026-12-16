import { formatPercent } from '../format';
import type { Channel } from '../types';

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
    <section className="space-y-3 rounded-xl border border-slate-200 p-4">
      <div>
        <h2 className="text-base font-semibold text-slate-900">
          Откуда брони и сколько берёт площадка
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Комиссия 15 % — пример. Впишите ставку из своего договора или личного
          кабинета площадки. Доля — какая часть ночей приходит через канал.
        </p>
      </div>

      <div className="grid grid-cols-[1fr_4.5rem_4.5rem] gap-2 text-xs font-medium text-slate-500">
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
            <span className="text-sm text-slate-700">{channel.name}</span>
            <input
              type="text"
              inputMode="decimal"
              aria-label={`${channel.name}: доля, %`}
              value={channel.share}
              onChange={(event) =>
                onCellChange(index, 'share', event.target.value)
              }
              className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-right text-sm text-slate-900 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
            <input
              type="text"
              inputMode="decimal"
              aria-label={`${channel.name}: комиссия, %`}
              value={channel.fee}
              onChange={(event) =>
                onCellChange(index, 'fee', event.target.value)
              }
              className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-right text-sm text-slate-900 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />
          </div>
        ))}
      </div>

      <p className="text-sm text-slate-600">
        Средняя комиссия:{' '}
        <strong className="font-medium text-slate-900">
          {formatPercent(commission * 100)}
        </strong>
        {showSumWarning ? (
          <span>
            {' '}
            · доли в сумме {formatPercent(sharesSum)}, калькулятор привёл их к
            100 %
          </span>
        ) : null}
      </p>
    </section>
  );
}
