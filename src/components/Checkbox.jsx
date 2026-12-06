import React, { useEffect, useRef } from 'react';

const boxSizeStyles = {
  sm: 'size-4 rounded',
  md: 'size-5 rounded',
};

const iconSizeStyles = {
  sm: 'size-3',
  md: 'size-3.5',
};

export const Checkbox = React.forwardRef(
  (
    {
      id,
      name,
      label,
      description,
      checked,
      defaultChecked,
      indeterminate = false,
      disabled = false,
      size = 'sm',
      onChange,
      className = '',
      ...props
    },
    ref
  ) => {
    const inputRef = useRef(null);

    useEffect(() => {
      const el = ref && typeof ref !== 'function' ? ref.current : inputRef.current;
      if (el) {
        el.indeterminate = Boolean(indeterminate);
      }
    }, [indeterminate, ref]);

    const resolvedRef = ref || inputRef;
    const inputId = id || name;

    return (
      <div className={`inline-flex items-start gap-2.5 ${className}`}>
        <div className="relative flex shrink-0 items-center justify-center pt-0.5">
          <input
            ref={resolvedRef}
            id={inputId}
            name={name}
            type="checkbox"
            checked={checked}
            defaultChecked={defaultChecked}
            disabled={disabled}
            onChange={onChange}
            className={`peer sr-only`}
            {...props}
          />
          <label
            htmlFor={inputId}
            className={`flex cursor-pointer items-center justify-center border transition-all duration-150 ${boxSizeStyles[size]} ${
              disabled
                ? 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400'
                : 'border-gray-300 bg-white text-white hover:border-amber-500 peer-checked:border-amber-500 peer-checked:bg-amber-500 peer-checked:hover:bg-amber-600 peer-indeterminate:border-amber-500 peer-indeterminate:bg-amber-500 peer-focus-visible:ring-4 peer-focus-visible:ring-amber-500/25'
            }`}
          >
            {indeterminate ? (
              <svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                className={iconSizeStyles[size]}
                aria-hidden="true"
              >
                <path d="M3 7h8" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`${iconSizeStyles[size]} opacity-0 transition-opacity peer-checked:opacity-100`}
                aria-hidden="true"
              >
                <path d="M2.5 7.5L5.5 10.5L11.5 3.5" />
              </svg>
            )}
          </label>
        </div>

        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <label
                htmlFor={inputId}
                className={`text-sm font-medium leading-5 ${
                  disabled ? 'cursor-not-allowed text-gray-400' : 'cursor-pointer text-gray-900'
                }`}
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-sm font-normal leading-5 text-gray-500">{description}</p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
