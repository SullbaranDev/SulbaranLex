import React, { type ReactNode } from "react";
import clsx from "clsx";
import { useDropdownSidebar } from "./DropdownSidebarContext";

interface DropdownSidebarMenuProps {
  children: ReactNode;

  /** Layout */
  maxHeight?: string;
  gap?: string;

  /** Styles */
  bgColor?: string;
  textColor?: string;
  rounded?: boolean;

  /** Extra */
  className?: string;
}

export const DropdownSidebarMenu: React.FC<DropdownSidebarMenuProps> = ({
  children,
  maxHeight = "max-h-96",
  gap = "gap-1",
  bgColor = "bg-transparent",
  textColor = "text-gray-700",
  rounded = true,
  className,
}) => {
  const { open } = useDropdownSidebar();

  return (
    <div
      className={clsx(
        "flex flex-col overflow-hidden transition-all duration-300",
        gap,
        bgColor,
        textColor,
        rounded && "rounded-md",
        open ? maxHeight : "max-h-0",
        open ? "mt-1" : "mt-0",
        className
      )}
    >
      {children}
    </div>
  );
};