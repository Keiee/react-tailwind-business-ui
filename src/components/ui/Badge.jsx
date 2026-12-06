import React from 'react';

const softVariantStyles = {
  gray: 'bg-gray-50 text-gray-700 ring-gray-500/15',
  brand: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  warning: 'bg-yellow-50 text-yellow-800 ring-yellow-600/20',
  error: 'bg-red-50 text-red-700 ring-red-600/20',
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
};

const outlineVariantStyles = {
  gray: 'bg-transparent text-gray-700 ring-gray-600/40',
  brand: 'bg-amber-600/5 text-amber-700 ring-amber-600/50',
  warning: 'bg-yellow-600/5 text-yellow-700 ring-yellow-600/50',
  error: 'bg-red-600/5 text-red-700 ring-red-600/50',
  success: 'bg-emerald-600/5 text-emerald-700 ring-emerald-600/50',
};

const sizeStyles = {
  sm: {
    badge: 'px-2 py-0.5 text-xs leading-4 gap-1',
    icon: 'size-3.5',
  },
  md: {
    badge: 'px-2.5 py-0.5 text-sm leading-5 gap-1',
    icon: 'size-3.5',
  },
  lg: {
    badge: 'px-3 py-1 text-sm leading-5 gap-1.5',
    icon: 'size-4',
  },
};

export const Badge = ({
  children,
  color = 'gray',
  variant = 'soft',
  shape = 'pill',
  size = 'sm',
  icon,
  className = '',
  ...props
}) => {
  const currentSize = sizeStyles[size] || sizeStyles.sm;
  const colorClass =
    variant === 'outline'
      ? outlineVariantStyles[color] || outlineVariantStyles.gray
      : softVariantStyles[color] || softVariantStyles.gray;

  const shapeClass =
    shape === 'rounded'
      ? size === 'lg'
        ? 'rounded-lg'
        : 'rounded-md'
      : 'rounded-full';

  return (
    <span
      className={`inline-flex w-fit items-center justify-center font-medium ring-1 ring-inset ${currentSize.badge} ${colorClass} ${shapeClass} ${className}`}
      {...props}
    >
      {icon && (
        <span className={`inline-flex shrink-0 items-center justify-center ${currentSize.icon}`}>
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
