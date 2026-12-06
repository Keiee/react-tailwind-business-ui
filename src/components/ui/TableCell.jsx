import React, { useEffect, useRef } from 'react';
import { Badge } from './Badge';
import { Toggle } from './Toggle';

export const TableCell = React.forwardRef(
  (
    {
      children,
      title,
      subtitle,
      valueText,
      avatarSrc,
      avatarAlt = '',
      badge,
      control, // 'checkbox' | 'checkbox-md' | 'radio' | 'toggle' | null
      checked = false,
      onChange,
      controlAriaLabel = 'Select row',
      actions, // array of { label, onClick, variant: 'gray' | 'brand' | 'danger' }
      iconActions, // array of { icon, label, onClick }
      trailingIcon,
      align = 'left', // 'left' | 'center' | 'right'
      className = '',
      ...props
    },
    ref
  ) => {
    const checkboxRef = useRef(null);

    useEffect(() => {
      if (checkboxRef.current) {
        checkboxRef.current.checked = Boolean(checked);
      }
    }, [checked]);

    const alignClass =
      align === 'center'
        ? 'justify-center text-center'
        : align === 'right'
        ? 'justify-end text-right'
        : 'justify-start text-left';

    const handleControlToggle = () => {
      if (onChange) {
        onChange(!checked);
      }
    };

    const renderControl = () => {
      if (!control) return null;

      if (control === 'toggle') {
        return (
          <Toggle
            size="sm"
            checked={Boolean(checked)}
            onChange={onChange}
            aria-label={controlAriaLabel}
          />
        );
      }

      if (control === 'radio') {
        return (
          <button
            type="button"
            role="radio"
            aria-checked={Boolean(checked)}
            aria-label={controlAriaLabel}
            onClick={handleControlToggle}
            className={`flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/20 ${
              checked
                ? 'border-amber-500 bg-amber-500'
                : 'border-gray-300 bg-white hover:border-amber-500'
            }`}
          >
            {checked && <span className="size-1.5 rounded-full bg-white" />}
          </button>
        );
      }

      const isMd = control === 'checkbox-md';
      const boxSize = isMd ? 'size-5' : 'size-4';
      const checkSize = isMd ? 'size-3.5' : 'size-3';

      return (
        <button
          type="button"
          role="checkbox"
          aria-checked={Boolean(checked)}
          aria-label={controlAriaLabel}
          onClick={handleControlToggle}
          className={`flex ${boxSize} shrink-0 cursor-pointer items-center justify-center rounded border transition-colors duration-150 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/20 ${
            checked
              ? 'border-amber-500 bg-amber-500 text-white hover:bg-amber-600'
              : 'border-gray-300 bg-white text-transparent hover:border-amber-500'
          }`}
        >
          <svg
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${checkSize} text-white ${checked ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden="true"
          >
            <path d="M2.5 7.5L5.5 10.5L11.5 3.5" />
          </svg>
        </button>
      );
    };

    return (
      <td
        ref={ref}
        className={`h-16 border-b border-gray-200 bg-white px-6 py-4 text-sm leading-5 text-gray-600 transition-colors duration-150 hover:bg-gray-50 ${className}`}
        {...props}
      >
        <div
          className={`flex items-center gap-3 ${
            trailingIcon && !children && !title && !valueText && !badge && !actions && !iconActions
              ? 'justify-between'
              : alignClass
          }`}
        >
          {renderControl()}

          {avatarSrc && (
            <img
              src={avatarSrc}
              alt={avatarAlt || title || 'Avatar'}
              className="size-10 shrink-0 rounded-full border border-gray-200 object-cover"
            />
          )}

          {(title || subtitle) && (
            <div className="flex min-w-0 flex-col items-start text-left">
              {title && (
                <span className="truncate font-medium text-gray-700">{title}</span>
              )}
              {subtitle && (
                <span className="truncate font-normal text-gray-500">{subtitle}</span>
              )}
            </div>
          )}

          {valueText !== undefined && valueText !== null && (
            <span className="text-base font-normal leading-6 text-gray-500 tabular-nums">
              {valueText}
            </span>
          )}

          {badge && (
            <Badge
              color={badge.color || 'success'}
              variant={badge.variant || 'soft'}
              shape={badge.shape || 'rounded'}
              size={badge.size || 'sm'}
              icon={badge.icon}
            >
              {badge.label}
            </Badge>
          )}

          {actions && actions.length > 0 && (
            <div className="flex items-center gap-2.5">
              {actions.map((action, idx) => {
                const actionColor =
                  action.variant === 'danger'
                    ? 'text-red-600 hover:text-red-700'
                    : action.variant === 'brand'
                    ? 'text-amber-600 hover:text-amber-700'
                    : 'text-gray-500 hover:text-gray-700';

                return (
                  <button
                    key={action.label || idx}
                    type="button"
                    onClick={action.onClick}
                    className={`cursor-pointer rounded-lg text-sm font-semibold leading-5 transition-colors ${actionColor}`}
                  >
                    {action.label}
                  </button>
                );
              })}
            </div>
          )}

          {iconActions && iconActions.length > 0 && (
            <div className="flex items-center gap-2.5">
              {iconActions.map((item, idx) => (
                <button
                  key={item.label || idx}
                  type="button"
                  aria-label={item.label}
                  title={item.label}
                  onClick={item.onClick}
                  className="inline-flex size-5 cursor-pointer items-center justify-center rounded text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900"
                >
                  {item.icon}
                </button>
              ))}
            </div>
          )}

          {children}

          {trailingIcon && (
            <span className="inline-flex size-5 shrink-0 items-center justify-center text-gray-700">
              {trailingIcon}
            </span>
          )}
        </div>
      </td>
    );
  }
);

TableCell.displayName = 'TableCell';

export default TableCell;
