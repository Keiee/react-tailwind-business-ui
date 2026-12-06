import React, { useState } from 'react';

const positionClasses = {
  top: {
    container: 'bottom-full left-1/2 -translate-x-1/2 mb-2.5',
    arrow: 'top-full -translate-y-1/2 rotate-45',
    align: {
      start: 'left-4',
      center: 'left-1/2 -translate-x-1/2',
      end: 'right-4',
    },
  },
  bottom: {
    container: 'top-full left-1/2 -translate-x-1/2 mt-2.5',
    arrow: 'bottom-full translate-y-1/2 rotate-45',
    align: {
      start: 'left-4',
      center: 'left-1/2 -translate-x-1/2',
      end: 'right-4',
    },
  },
  left: {
    container: 'right-full top-1/2 -translate-y-1/2 mr-2.5',
    arrow: 'left-full -translate-x-1/2 rotate-45',
    align: {
      start: 'top-3',
      center: 'top-1/2 -translate-y-1/2',
      end: 'bottom-3',
    },
  },
  right: {
    container: 'left-full top-1/2 -translate-y-1/2 ml-2.5',
    arrow: 'right-full translate-x-1/2 rotate-45',
    align: {
      start: 'top-3',
      center: 'top-1/2 -translate-y-1/2',
      end: 'bottom-3',
    },
  },
};

export const Tooltip = ({
  title,
  description,
  children,
  placement = 'top',
  align = 'center',
  showArrow = true,
  className = '',
}) => {
  const [visible, setVisible] = useState(false);

  const pos = positionClasses[placement] || positionClasses.top;
  const arrowAlign = pos.align[align] || pos.align.center;
  const isDetailed = Boolean(description);

  return (
    <div
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}

      {visible && (title || description) && (
        <div
          role="tooltip"
          className={`pointer-events-none absolute z-50 rounded-lg bg-gray-900 p-2.5 text-white shadow-lg transition-opacity duration-150 ${
            isDetailed ? 'w-80' : 'w-max max-w-64'
          } ${pos.container}`}
        >
          <div className="flex flex-col items-start gap-1">
            {title && (
              <div className="text-xs font-semibold leading-4 text-white">{title}</div>
            )}
            {description && (
              <div className="text-xs font-normal leading-4 text-gray-300">{description}</div>
            )}
          </div>

          {showArrow && (
            <span
              aria-hidden="true"
              className={`absolute size-2.5 rounded-[1px] bg-gray-900 ${pos.arrow} ${arrowAlign}`}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
