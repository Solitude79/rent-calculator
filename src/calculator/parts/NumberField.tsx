import { useId } from 'react';
import { fieldInputClass, fieldLabelClass, hintClass } from './styles';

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
      <label htmlFor={inputId} className={fieldLabelClass}>
        {label}
      </label>
      <input
        id={inputId}
        type="text"
        inputMode={inputMode}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={ariaLabel}
        className={fieldInputClass}
      />
      {hint ? <p className={hintClass}>{hint}</p> : null}
    </div>
  );
}
