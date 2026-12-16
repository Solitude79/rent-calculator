interface ResultRowProps {
  label: string;
  value: string;
  valueTestId?: string;
  valueClassName?: string;
}

export function ResultRow({
  label,
  value,
  valueTestId,
  valueClassName = 'text-slate-900',
}: ResultRowProps) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-sm">
      <span className="text-slate-600">{label}</span>
      <span
        data-testid={valueTestId}
        className={`font-medium whitespace-nowrap ${valueClassName}`}
      >
        {value}
      </span>
    </div>
  );
}
