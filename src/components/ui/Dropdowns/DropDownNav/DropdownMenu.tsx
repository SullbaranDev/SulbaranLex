import React, { type ReactNode } from "react";
import clsx from "clsx";
import { useDropdown } from "./DropdownContext";

interface DropdownMenuProps {
  children: ReactNode;
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  rounded?: boolean;
  shadow?: string;
  className?: string;
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({
  children,
  bgColor = "bg-white",
  textColor = "text-gray-700",
  borderColor = "border-gray-200",
  rounded = true,
  shadow = "shadow-lg",
}) => {
  const { open } = useDropdown();

  return (
    <div
      className={clsx(
        "absolute left-0 mt-2 min-w-45 border transition-all duration-200 ease-out overflow-hidden",
        bgColor,
        textColor,
        borderColor,
        shadow,
        rounded && "rounded-md",
        open
          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
          : "opacity-0 -translate-y-2 scale-95 pointer-events-none"
      )}
    >
      {children}
    </div>
  );
};