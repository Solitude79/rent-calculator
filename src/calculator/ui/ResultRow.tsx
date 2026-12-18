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
  valueClassName = 'text-forest',
}: ResultRowProps) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-[13px]">
      <span className="leading-relaxed text-forest-muted">{label}</span>
      <span
        data-testid={valueTestId}
        className={`font-medium whitespace-nowrap tabular-nums ${valueClassName}`}
      >
        {value}
      </span>
    </div>
  );
}
