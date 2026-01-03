import React, { type ReactNode } from "react";
import clsx from "clsx";

interface DropdownItemProps {
  children: ReactNode;
  onClick?: () => void;
  hoverBgColor?: string;
  textColor?: string;
  padding?: string;
  className?: string;
}

export const DropdownItem: React.FC<DropdownItemProps> = ({
  children,
  onClick,
  hoverBgColor = "hover:bg-gray-100",
  textColor = "text-gray-800",
  padding = "px-4 py-2",
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "w-full text-left transition-colors duration-150",
        padding,
        textColor,
        hoverBgColor
      )}
    >
      {children}
    </button>
  );
};