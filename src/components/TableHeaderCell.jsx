import React, { useEffect, useRef } from 'react';

export const TableHeaderCell = React.forwardRef(
  (
    {
      children,
      showCheckbox = false,
      checked = false,
      indeterminate = false,
      onCheckboxChange,
      checkboxAriaLabel = 'Select all rows',
      sortable = false,
      sortDirection = null, // 'asc' | 'desc' | null
      onSort,
      align = 'left', // 'left' | 'center' | 'right'
      className = '',
      ...props
    },
    ref
  ) => {
    const checkboxRef = useRef(null);

    useEffect(() => {
      if (checkboxRef.current) {
        checkboxRef.current.indeterminate = Boolean(indeterminate);
      }
    }, [indeterminate]);

    const alignClass =
      align === 'center'
        ? 'justify-center text-center'
        : align === 'right'
        ? 'justify-end text-right'
        : 'justify-start text-left';

    const handleSortClick = () => {
      if (sortable && onSort) {
        onSort();
      }
    };

    return (
      <th
        ref={ref}
        scope="col"
        onClick={handleSortClick}
        className={`group border-b border-gray-200 bg-white px-6 py-3 text-xs font-medium leading-4 text-gray-500 transition-colors duration-150 select-none ${
          sortable ? 'cursor-pointer hover:bg-gray-50 hover:text-gray-700' : 'hover:bg-gray-50/60'
        } ${className}`}
        {...props}
      >
        <div className={`flex items-center gap-3 ${alignClass}`}>
          {showCheckbox && (
            <div
              className="relative flex shrink-0 items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                ref={checkboxRef}
                type="checkbox"
                checked={checked}
                onChange={onCheckboxChange}
                aria-label={checkboxAriaLabel}
                className="peer sr-only"
              />
              <span
                onClick={() => {
                  if (onCheckboxChange) {
                    onCheckboxChange({ target: { checked: !checked } });
                  }
                }}
                className={`flex size-4 cursor-pointer items-center justify-center rounded border transition-all duration-150 ${
                  checked || indeterminate
                    ? 'border-amber-500 bg-amber-500 text-white hover:bg-amber-600'
                    : 'border-gray-300 bg-white text-transparent hover:border-amber-500'
                }`}
              >
                {indeterminate ? (
                  <svg
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="size-3 text-white"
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
                    className={`size-3 text-white ${checked ? 'opacity-100' : 'opacity-0'}`}
                    aria-hidden="true"
                  >
                    <path d="M2.5 7.5L5.5 10.5L11.5 3.5" />
                  </svg>
                )}
              </span>
            </div>
          )}

          {children !== undefined && children !== null && children !== '' && (
            <span className="inline-flex items-center gap-1.5">
              <span>{children}</span>
              {sortable && (
                <span
                  aria-hidden="true"
                  className={`inline-flex flex-col text-[9px] leading-none ${
                    sortDirection ? 'text-amber-600' : 'text-gray-400 group-hover:text-gray-600'
                  }`}
                >
                  <span className={sortDirection === 'asc' ? 'font-bold' : 'opacity-50'}>▲</span>
                  <span className={sortDirection === 'desc' ? 'font-bold' : 'opacity-50'}>▼</span>
                </span>
              )}
            </span>
          )}
        </div>
      </th>
    );
  }
);

TableHeaderCell.displayName = 'TableHeaderCell';

export default TableHeaderCell;
