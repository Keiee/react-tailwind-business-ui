import React from 'react';

export const Textarea = React.forwardRef(
  (
    {
      id,
      name,
      label,
      required = false,
      hint,
      error,
      rows = 4,
      disabled = false,
      resizable = true,
      className = '',
      wrapperClassName = '',
      ...props
    },
    ref
  ) => {
    const textareaId = id || name;
    const hasError = Boolean(error);

    return (
      <div className={`flex w-full max-w-80 flex-col gap-2 ${wrapperClassName}`}>
        {label && (
          <label
            htmlFor={textareaId}
            className="inline-flex items-center gap-1 text-sm font-medium leading-5 text-gray-700"
          >
            <span>{label}</span>
            {required && <span className="text-red-500">*</span>}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          name={name}
          rows={rows}
          disabled={disabled}
          aria-invalid={hasError}
          className={`min-h-28 w-full rounded-lg border bg-white px-3 py-2.5 text-base font-normal leading-6 text-gray-900 shadow-xs transition-all duration-150 placeholder:text-gray-400 focus:outline-none ${
            resizable ? 'resize-y' : 'resize-none'
          } ${
            disabled
              ? 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 shadow-none'
              : hasError
              ? 'border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/20'
              : 'border-gray-300 hover:border-gray-400 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/25'
          } ${className}`}
          {...props}
        />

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

Textarea.displayName = 'Textarea';

export default Textarea;
