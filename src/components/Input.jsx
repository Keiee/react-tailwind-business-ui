import React from 'react';

const sizeStyles = {
  sm: 'px-3 py-2 text-base leading-6',
  md: 'px-3.5 py-2.5 text-base leading-6',
};

export const Input = React.forwardRef(
  (
    {
      id,
      name,
      label,
      required = false,
      hint,
      error,
      size = 'sm',
      leadingIcon,
      trailingIcon,
      disabled = false,
      className = '',
      wrapperClassName = '',
      ...props
    },
    ref
  ) => {
    const inputId = id || name;
    const hasError = Boolean(error);

    return (
      <div className={`flex w-full max-w-80 flex-col gap-1.5 ${wrapperClassName}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="inline-flex items-center gap-1 text-sm font-medium leading-5 text-gray-700"
          >
            <span>{label}</span>
            {required && <span className="text-red-500">*</span>}
          </label>
        )}

        <div className="relative flex items-center">
          {leadingIcon && (
            <span className="pointer-events-none absolute left-3 inline-flex size-5 shrink-0 items-center justify-center text-gray-400">
              {leadingIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            name={name}
            disabled={disabled}
            aria-invalid={hasError}
            className={`w-full rounded-lg border bg-white font-normal text-gray-900 shadow-xs transition-all duration-150 placeholder:text-gray-400 focus:outline-none ${
              sizeStyles[size]
            } ${leadingIcon ? 'pl-10' : ''} ${
              trailingIcon || hasError ? 'pr-10' : ''
            } ${
              disabled
                ? 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 shadow-none'
                : hasError
                ? 'border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20'
                : 'border-gray-300 hover:border-gray-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/25'
            } ${className}`}
            {...props}
          />

          {(trailingIcon || hasError) && (
            <span
              className={`pointer-events-none absolute right-3 inline-flex size-5 shrink-0 items-center justify-center ${
                hasError ? 'text-red-500' : 'text-gray-400'
              }`}
            >
              {hasError && !trailingIcon ? (
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.67"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                  aria-hidden="true"
                >
                  <circle cx="10" cy="10" r="7.5" />
                  <path d="M10 6.66667V10" />
                  <path d="M10 13.3333H10.0083" />
                </svg>
              ) : (
                trailingIcon
              )}
            </span>
          )}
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
  }
);

Input.displayName = 'Input';

export default Input;
