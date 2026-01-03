import React, { type ReactNode } from "react";
import clsx from "clsx";
import { FaAngleDown } from "react-icons/fa";
import { useDropdown } from "./DropdownContext";

interface DropdownTriggerProps {
  children: ReactNode;
  bgColor?: string;
  textColor?: string;
  hoverBgColor?: string;
  rounded?: boolean;
  padding?: string;
  className?: string;
}

export const DropdownTrigger: React.FC<DropdownTriggerProps> = ({
  children,
  bgColor = "bg-gray-100",
  textColor = "text-gray-800",
  hoverBgColor = "hover:bg-gray-200",
  rounded = true,
  padding = "px-4 py-2",
}) => {
  const { open } = useDropdown();

  return (
    <button
      type="button"
      className={clsx(
        "flex items-center justify-between gap-2 transition-all duration-300",
        padding,
        rounded && "rounded-md",
        bgColor,
        textColor,
        hoverBgColor
      )}
    >
      {children}
      <FaAngleDown
        className={clsx("transition-transform duration-300", open ? "rotate-180" : "rotate-0")}
      />
    </button>
  );
};