import React from 'react';

const variantStyles = {
  primary:
    'bg-amber-500 text-white border-amber-500 hover:bg-amber-600 focus-visible:ring-4 focus-visible:ring-amber-500/25 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200',
  secondary:
    'bg-white text-amber-600 border-amber-500 hover:bg-amber-50 focus-visible:ring-4 focus-visible:ring-amber-500/25 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-200',
  ghost:
    'bg-transparent text-gray-700 border-transparent hover:bg-gray-100 focus-visible:ring-4 focus-visible:ring-gray-500/15 disabled:text-gray-400',
};

const sizeStyles = {
  sm: 'px-3 py-2 text-sm leading-5 gap-2',
  md: 'px-3.5 py-2.5 text-sm leading-5 gap-2',
  lg: 'px-4 py-2.5 text-sm leading-5 gap-2',
  xl: 'px-4 py-3 text-base leading-6 gap-2',
  '2xl': 'px-5 py-3.5 text-base leading-6 gap-2.5',
};

export const Button = React.forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      leftIcon,
      rightIcon,
      disabled = false,
      className = '',
      type = 'button',
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={`inline-flex items-center justify-center rounded-lg border font-semibold shadow-xs transition-all duration-150 focus:outline-none disabled:cursor-not-allowed disabled:shadow-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {leftIcon && <span className="inline-flex size-5 shrink-0 items-center justify-center">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="inline-flex size-5 shrink-0 items-center justify-center">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
