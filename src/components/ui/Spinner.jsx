import React from 'react';

const sizeStyles = {
  sm: {
    ring: 'size-6 border-4',
  },
  md: {
    ring: 'size-12 border-4',
  },
  lg: {
    ring: 'size-14 border-4',
  },
  xl: {
    ring: 'size-16 border-4',
  },
};

export const Spinner = React.forwardRef(
  (
    {
      size = 'sm', // 'sm' | 'md' | 'lg' | 'xl'
      variant = 'track', // 'track' | 'ring'
      label = 'Loading...',
      showLabel = true,
      className = '',
      spinnerClassName = '',
      labelClassName = '',
      ...props
    },
    ref
  ) => {
    const currentSize = sizeStyles[size] || sizeStyles.sm;
    const hasTrack = variant === 'track';

    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        aria-label={label || 'Loading'}
        className={`inline-flex flex-col items-center justify-center gap-4 ${className}`}
        {...props}
      >
        <div className="relative inline-flex items-center justify-center">
          {hasTrack && (
            <span
              aria-hidden="true"
              className={`rounded-full border-gray-200 ${currentSize.ring}`}
            />
          )}
          <span
            aria-hidden="true"
            className={`animate-spin rounded-full border-transparent border-t-amber-500 ${
              hasTrack ? 'absolute inset-0' : 'border-amber-500/30 border-t-amber-500'
            } ${currentSize.ring} ${spinnerClassName}`}
          />
        </div>

        {showLabel && label && (
          <span
            className={`text-sm font-medium leading-5 text-black ${labelClassName}`}
          >
            {label}
          </span>
        )}
      </div>
    );
  }
);

Spinner.displayName = 'Spinner';

export default Spinner;
