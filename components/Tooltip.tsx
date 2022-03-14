import clsx from "clsx";
import * as React from "react";
import { Tooltip as TippyTooltip } from "react-tippy";

type TooltipTextProps = {
  content?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

const Tooltip = ({ content, children, className }: TooltipTextProps) => {
  return (
    <TippyTooltip
      trigger="mouseenter"
      interactive
      html={
        <div
          className={clsx(
            className,
            "inline-block w-96 rounded-md bg-black p-3 text-gray-200 shadow-md",
            "border border-gray-600"
          )}
        >
          {content}
        </div>
      }
    >
      {children}
    </TippyTooltip>
  );
};

export default Tooltip;
