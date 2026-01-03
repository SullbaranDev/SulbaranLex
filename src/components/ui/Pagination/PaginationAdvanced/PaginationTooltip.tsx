import React, { type ReactNode } from "react";
import clsx from "clsx";

interface TooltipProps {
  children: ReactNode;
  content: string;
}

export const PaginationTooltip: React.FC<TooltipProps> = ({ children, content }) => {
  return (
    <div className="relative group inline-block">
      {children}
      <div
        className={clsx(
          "absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
        )}
      >
        {content}
      </div>
    </div>
  );
};

PaginationTooltip.displayName = "Tooltip";