import React from 'react';
import { Tooltip } from '../components/ui/Tooltip';

const InfoIcon = () => (
  <span
    aria-hidden="true"
    className="inline-flex size-3.5 items-center justify-center rounded-full border border-gray-400 text-[10px] font-bold leading-none text-gray-500"
  >
    i
  </span>
);

const sampleDescription =
  'Tooltips are used to describe or identify an element. In most scenarios, tooltips help the user understand meaning, function or alt-text.';

export const TooltipVariantsExample = () => {
  return (
    <div className="flex flex-wrap items-center gap-12 p-10">
      {/* 1. Simple tooltip without arrow */}
      <Tooltip title="This is tooltip" placement="top" align="center" showArrow={false}>
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>

      {/* 2. Top placement with bottom arrows (center / left / right) */}
      <Tooltip title="This is tooltip" placement="top" align="center" showArrow>
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>

      <Tooltip title="This is tooltip" placement="top" align="start" showArrow>
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>

      <Tooltip title="This is tooltip" placement="top" align="end" showArrow>
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>

      {/* 3. Bottom placement with top arrow */}
      <Tooltip title="This is tooltip" placement="bottom" align="center" showArrow>
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>

      {/* 4. Left & Right placements */}
      <Tooltip title="This is tooltip" placement="left" align="center" showArrow>
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>

      <Tooltip title="This is tooltip" placement="right" align="center" showArrow>
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>

      {/* 5. Supporting text variants */}
      <Tooltip
        title="This is tooltip"
        description={sampleDescription}
        placement="top"
        align="center"
        showArrow={false}
      >
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>

      <Tooltip
        title="This is tooltip"
        description={sampleDescription}
        placement="top"
        align="start"
        showArrow
      >
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>

      <Tooltip
        title="This is tooltip"
        description={sampleDescription}
        placement="top"
        align="end"
        showArrow
      >
        <button type="button" className="inline-flex items-center">
          <InfoIcon />
        </button>
      </Tooltip>
    </div>
  );
};

export default TooltipVariantsExample;
