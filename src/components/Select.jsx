import React, { useState, useRef, useEffect } from 'react';

export const Select = ({
  label,
  hint,
  error,
  placeholder = 'Select an option',
  options = [],
  value,
  defaultValue,
  onChange,
  leadingIcon,
  showChevron = true,
  disabled = false,
  className = '',
}) => {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const currentValue = isControlled ? value : internalValue;
  const selectedOption = options.find((opt) => opt.value === currentValue);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    if (option.disabled) return;
    if (!isControlled) {
      setInternalValue(option.value);
    }
    if (onChange) {
      onChange(option.value, option);
    }
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative flex w-80 flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="inline-flex items-center gap-1.5 text-sm font-medium leading-5 text-gray-700">
          <span>{label}</span>
        </label>
      )}

      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`flex w-full items-center justify-between gap-2.5 rounded-lg border bg-white px-3.5 py-2 text-left shadow-xs transition-all duration-150 focus:outline-none ${
          disabled
            ? 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400'
            : error
            ? 'border-red-500 focus-visible:ring-4 focus-visible:ring-red-500/20'
            : isOpen
            ? 'border-amber-500 ring-4 ring-amber-500/25'
            : 'border-gray-300 hover:border-gray-400 focus-visible:border-amber-500 focus-visible:ring-4 focus-visible:ring-amber-500/25'
        }`}
      >
        <div className="flex flex-1 items-center gap-2.5 truncate">
          {(selectedOption?.icon || leadingIcon) && (
            <span className="inline-flex size-5 shrink-0 items-center justify-center text-gray-400">
              {selectedOption?.icon || leadingIcon}
            </span>
          )}
          <span
            className={`truncate text-base leading-6 ${
              selectedOption ? 'font-medium text-gray-700' : 'font-normal text-gray-400'
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>

        {showChevron && (
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.67"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`size-5 shrink-0 text-gray-400 transition-transform duration-150 ${
              isOpen ? 'rotate-180 text-gray-600' : ''
            }`}
            aria-hidden="true"
          >
            <path d="M5 7.5L10 12.5L15 7.5" />
          </svg>
        )}
      </button>

      {isOpen && !disabled && (
        <ul
          role="listbox"
          className="absolute left-0 top-full z-50 mt-1.5 max-h-60 w-full overflow-auto rounded-lg border border-gray-200 bg-white py-1 shadow-lg"
        >
          {options.length === 0 ? (
            <li className="px-3.5 py-2 text-sm text-gray-400">No options available</li>
          ) : (
            options.map((option) => {
              const isSelected = option.value === currentValue;
              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(option)}
                  className="px-1"
                >
                  <div
                    className={`flex cursor-pointer items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-base font-medium leading-6 transition-colors ${
                      option.disabled
                        ? 'cursor-not-allowed text-gray-300'
                        : isSelected
                        ? 'bg-amber-50 text-amber-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      {option.icon && (
                        <span className="inline-flex size-5 shrink-0 items-center justify-center text-gray-500">
                          {option.icon}
                        </span>
                      )}
                      <span className="truncate">{option.label}</span>
                    </div>

                    {isSelected && (
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      >
                        <path d="M16.6667 5L7.50004 14.1667L3.33337 10" />
                      </svg>
                    )}
                  </div>
                </li>
              );
            })
          )}
        </ul>
      )}

      {(error || hint) && (
        <p className={`text-sm font-normal leading-5 ${error ? 'text-red-600' : 'text-gray-500'}`}>
          {error || hint}
        </p>
      )}
    </div>
  );
};

export default Select;
