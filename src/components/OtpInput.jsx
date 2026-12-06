import React, { useRef, useState } from 'react';

export const OtpInput = ({
  length = 4,
  label = 'Secure code',
  hint,
  error,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  disabled = false,
  className = '',
}) => {
  const isControlled = value !== undefined;
  const [internalCode, setInternalCode] = useState(() =>
    String(defaultValue).slice(0, length).split('')
  );
  const [focusedIndex, setFocusedIndex] = useState(null);
  const inputRefs = useRef([]);

  const rawValue = isControlled ? String(value).slice(0, length) : internalCode.join('');
  const digits = Array.from({ length }, (_, idx) => rawValue[idx] || '');
  const hasError = Boolean(error);

  const updateCode = (nextDigits) => {
    const joined = nextDigits.join('').slice(0, length);
    if (!isControlled) {
      setInternalCode(nextDigits);
    }
    if (onChange) {
      onChange(joined);
    }
    if (joined.length === length && !nextDigits.includes('') && onComplete) {
      onComplete(joined);
    }
  };

  const focusBox = (index) => {
    if (index >= 0 && index < length && inputRefs.current[index]) {
      inputRefs.current[index].focus();
      inputRefs.current[index].select();
    }
  };

  const handleChange = (index, e) => {
    if (disabled) return;
    const val = e.target.value.replace(/\D/g, '');

    if (!val) {
      const next = [...digits];
      next[index] = '';
      updateCode(next);
      return;
    }

    const next = [...digits];
    if (val.length > 1) {
      for (let i = 0; i < length - index; i++) {
        next[index + i] = val[i] || '';
      }
      updateCode(next);
      const nextFocus = Math.min(index + val.length, length - 1);
      focusBox(nextFocus);
    } else {
      next[index] = val[0];
      updateCode(next);
      if (index < length - 1) {
        focusBox(index + 1);
      }
    }
  };

  const handleKeyDown = (index, e) => {
    if (disabled) return;
    if (e.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        const next = [...digits];
        next[index - 1] = '';
        updateCode(next);
        focusBox(index - 1);
      } else {
        const next = [...digits];
        next[index] = '';
        updateCode(next);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      focusBox(index - 1);
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      focusBox(index + 1);
    }
  };

  const handlePaste = (index, e) => {
    if (disabled) return;
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '');
    if (!pasted) return;

    const next = [...digits];
    for (let i = 0; i < length - index && i < pasted.length; i++) {
      next[index + i] = pasted[i];
    }
    updateCode(next);
    const nextFocus = Math.min(index + pasted.length, length - 1);
    focusBox(nextFocus);
  };

  return (
    <div className={`inline-flex flex-col items-start gap-1.5 ${className}`}>
      {label && (
        <span className="text-sm font-medium leading-5 text-gray-900">{label}</span>
      )}

      <div className="inline-flex items-start gap-2">
        {digits.map((digit, idx) => {
          const isFilled = Boolean(digit);
          const isFocused = focusedIndex === idx;

          return (
            <input
              key={idx}
              ref={(el) => {
                inputRefs.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              value={digit}
              placeholder="0"
              disabled={disabled}
              aria-label={`${label || 'Code'} digit ${idx + 1}`}
              onFocus={() => setFocusedIndex(idx)}
              onBlur={() => setFocusedIndex(null)}
              onChange={(e) => handleChange(idx, e)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={(e) => handlePaste(idx, e)}
              className={`h-16 w-12 rounded-lg border px-2.5 py-0.5 text-center text-5xl font-medium leading-[60px] transition-all duration-150 focus:outline-none ${
                disabled
                  ? 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-900 placeholder:text-gray-400'
                  : hasError
                  ? 'border-red-500 bg-white text-gray-900 placeholder:text-gray-300 focus:border-red-500 focus:ring-4 focus:ring-red-500/20'
                  : isFocused
                  ? 'border-amber-500 bg-white text-gray-900 ring-4 ring-amber-500/25 placeholder:text-gray-300'
                  : isFilled
                  ? 'border-gray-300 bg-white text-gray-900 hover:border-gray-400'
                  : 'border-gray-300 bg-white text-gray-900 placeholder:text-gray-300 hover:border-gray-400'
              }`}
            />
          );
        })}
      </div>

      {(error || hint) && (
        <p
          className={`text-sm font-normal leading-5 ${
            hasError ? 'text-red-600' : 'text-gray-500'
          }`}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
};

export default OtpInput;
