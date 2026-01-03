import React, { type ReactNode } from "react";
import clsx from "clsx";

interface DropdownSidebarItemProps {
  children: ReactNode;

  /** Layout */
  width?: string;
  height?: string;
  padding?: string;

  /** Styles */
  bgColor?: string;
  hoverBgColor?: string;
  textColor?: string;

  /** Actions */
  onClick?: () => void;

  /** Extra */
  className?: string;
}

export const DropdownSidebarItem: React.FC<DropdownSidebarItemProps> = ({
  children,
  onClick,
  width = "w-full",
  height = "h-10",
  padding = "pl-10 pr-4",
  bgColor = "bg-transparent",
  hoverBgColor = "hover:bg-gray-100",
  textColor = "text-gray-800",
  className,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "text-left cursor-pointer transition-colors duration-150",
        width,
        height,
        padding,
        bgColor,
        textColor,
        hoverBgColor,
        className
      )}
    >
      {children}
    </button>
  );
};