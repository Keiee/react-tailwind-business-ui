import React from 'react';

export const ProgressBar = ({
  value = 0,
  max = 100,
  showLabel = true,
  labelPosition = 'right',
  formatLabel,
  barClassName = '',
  trackClassName = '',
  className = '',
  ...props
}) => {
  const safeMax = max > 0 ? max : 100;
  const clampedValue = Math.min(Math.max(Number(value) || 0, 0), safeMax);
  const percentage = Math.round((clampedValue / safeMax) * 100);
  const labelText = formatLabel ? formatLabel(percentage, clampedValue, safeMax) : `${percentage}%`;

  const containerLayout =
    labelPosition === 'bottom'
      ? 'flex-col items-end gap-2.5'
      : 'flex-row items-center gap-2.5';

  return (
    <div
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      className={`inline-flex w-80 ${containerLayout} ${className}`}
      {...props}
    >
      <div
        className={`h-2 w-full overflow-hidden rounded-full bg-gray-200 ${trackClassName}`}
      >
        <div
          style={{ width: `${percentage}%` }}
          className={`h-full rounded-full bg-amber-500 transition-all duration-300 ease-out ${barClassName}`}
        />
      </div>

      {showLabel && (
        <span className="shrink-0 text-xs font-normal leading-4 text-gray-400 tabular-nums">
          {labelText}
        </span>
      )}
    </div>
  );
};

export default ProgressBar;
