import React from 'react';

const outerSizeStyles = {
  sm: 'size-4',
  md: 'size-5',
};

const dotSizeStyles = {
  sm: 'size-1.5',
  md: 'size-2',
};

export const Radio = React.forwardRef(
  (
    {
      id,
      name,
      value,
      label,
      description,
      checked,
      defaultChecked,
      disabled = false,
      size = 'sm',
      onChange,
      className = '',
      ...props
    },
    ref
  ) => {
    const inputId = id || (name && value ? `${name}-${value}` : name);

    return (
      <div className={`inline-flex items-start gap-2.5 ${className}`}>
        <div className="relative flex shrink-0 items-center justify-center pt-0.5">
          <input
            ref={ref}
            id={inputId}
            name={name}
            type="radio"
            value={value}
            checked={checked}
            defaultChecked={defaultChecked}
            disabled={disabled}
            onChange={onChange}
            className="peer sr-only"
            {...props}
          />
          <label
            htmlFor={inputId}
            className={`group flex cursor-pointer items-center justify-center rounded-full border transition-all duration-150 ${outerSizeStyles[size]} ${
              disabled
                ? 'cursor-not-allowed border-gray-200 bg-gray-100'
                : 'border-gray-300 bg-white hover:border-amber-500 peer-checked:border-amber-500 peer-checked:bg-amber-500 peer-checked:hover:bg-amber-600 peer-focus-visible:ring-4 peer-focus-visible:ring-amber-500/25'
            }`}
          >
            <span
              className={`rounded-full bg-white opacity-0 transition-opacity peer-checked:opacity-100 ${dotSizeStyles[size]}`}
            />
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

Radio.displayName = 'Radio';

export default Radio;
