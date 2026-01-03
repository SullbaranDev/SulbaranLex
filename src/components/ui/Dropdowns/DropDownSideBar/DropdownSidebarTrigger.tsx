import React, { type ReactNode } from "react";
import clsx from "clsx";
import { FaAngleRight } from "react-icons/fa";
import { useDropdownSidebar } from "./DropdownSidebarContext";

interface DropdownSidebarTriggerProps {
  children: ReactNode;

  /** Layout */
  width?: string;
  height?: string;
  padding?: string;

  /** Styles */
  bgColor?: string;
  textColor?: string;
  hoverBgColor?: string;
  rounded?: boolean;

  /** Extra */
  className?: string;

  /**
   * Hook previo al toggle.
   * - return true  -> fuerza apertura
   * - return false -> cancela
   * - return void  -> toggle normal
   */
  onTrigger?: () => boolean | void;
}

export const DropdownSidebarTrigger: React.FC<DropdownSidebarTriggerProps> = ({
  children,
  width = "w-full",
  height = "h-12",
  padding = "px-4",
  bgColor = "bg-gray-100",
  textColor = "text-gray-800",
  hoverBgColor = "hover:bg-gray-200",
  rounded = true,
  className,
  onTrigger,
}) => {
  const { open, setOpen } = useDropdownSidebar();

  const handleClick = () => {
    const result = onTrigger?.();

    if (result === true) {
      setOpen(true);
      return;
    }

    if (result === false) {
      return;
    }

    setOpen(!open); // ✅ compatible con tu tipo
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={clsx(
        "flex items-center justify-between cursor-pointer transition-all duration-300",
        width,
        height,
        padding,
        bgColor,
        textColor,
        hoverBgColor,
        rounded && "rounded-md",
        className
      )}
    >
      {children}

      <FaAngleRight
        className={clsx(
          "transition-transform duration-300",
          open ? "rotate-90" : "rotate-0"
        )}
      />
    </button>
  );
};