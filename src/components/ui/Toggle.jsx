import React, { useState } from 'react';

const trackSizeStyles = {
  sm: 'h-5 w-9 p-0.5',
  md: 'h-6 w-11 p-0.5',
};

const thumbSizeStyles = {
  sm: 'size-4',
  md: 'size-5',
};

const thumbTranslateStyles = {
  sm: 'translate-x-4',
  md: 'translate-x-5',
};

export const Toggle = React.forwardRef(
  (
    {
      id,
      name,
      label,
      description,
      checked,
      defaultChecked = false,
      onChange,
      size = 'sm',
      disabled = false,
      className = '',
      ...props
    },
    ref
  ) => {
    const isControlled = checked !== undefined;
    const [internalChecked, setInternalChecked] = useState(Boolean(defaultChecked));
    const isOn = isControlled ? Boolean(checked) : internalChecked;

    const buttonId = id || name;

    const handleToggle = () => {
      if (disabled) return;
      const nextValue = !isOn;
      if (!isControlled) {
        setInternalChecked(nextValue);
      }
      if (onChange) {
        onChange(nextValue);
      }
    };

    return (
      <div className={`inline-flex items-start gap-2.5 ${className}`}>
        <button
          ref={ref}
          id={buttonId}
          name={name}
          type="button"
          role="switch"
          aria-checked={isOn}
          disabled={disabled}
          onClick={handleToggle}
          className={`relative inline-flex shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${
            trackSizeStyles[size]
          } ${
            disabled
              ? isOn
                ? 'cursor-not-allowed bg-amber-500/50'
                : 'cursor-not-allowed bg-gray-200'
              : isOn
              ? 'bg-amber-500 hover:bg-amber-600 focus-visible:ring-4 focus-visible:ring-amber-500/25'
              : 'bg-gray-200 hover:bg-gray-300 focus-visible:ring-4 focus-visible:ring-gray-400/20'
          }`}
          {...props}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none inline-block rounded-full bg-white shadow-xs transition-transform duration-200 ease-in-out ${
              thumbSizeStyles[size]
            } ${isOn ? thumbTranslateStyles[size] : 'translate-x-0'}`}
          />
        </button>

        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <label
                htmlFor={buttonId}
                onClick={handleToggle}
                className={`text-sm font-medium leading-5 ${
                  disabled ? 'cursor-not-allowed text-gray-400' : 'cursor-pointer text-gray-700'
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

Toggle.displayName = 'Toggle';

export default Toggle;
