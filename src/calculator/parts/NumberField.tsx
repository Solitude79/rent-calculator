import { useId } from 'react';

interface NumberFieldProps {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  inputMode?: 'decimal' | 'numeric';
  ariaLabel?: string;
  className?: string;
}

export function NumberField({
  id,
  label,
  value,
  onChange,
  hint,
  inputMode = 'decimal',
  ariaLabel,
  className,
}: NumberFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className="mb-1 block text-sm font-medium text-slate-700"
      >
        {label}
      </label>
      <input
        id={inputId}
        type="text"
        inputMode={inputMode}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={ariaLabel}
        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:outline-none"
      />
      {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}
