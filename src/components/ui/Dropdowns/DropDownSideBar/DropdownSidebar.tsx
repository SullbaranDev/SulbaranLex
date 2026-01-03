import { useState, useEffect, type ReactNode } from "react";
import clsx from "clsx";
import { useUI } from "../../../../hooks/useUI";
import { DropdownSidebarContext } from "./DropdownSidebarContext";
import { DropdownSidebarTrigger } from "./DropdownSidebarTrigger";
import { DropdownSidebarMenu } from "./DropdownSidebarMenu";
import { DropdownSidebarItem } from "./DropdownSidebarItem";

export interface DropdownSidebarProps {
  children: ReactNode;

  /** Layout */
  width?: string;
  height?: string;

  /** Styles */
  bgColor?: string;
  rounded?: boolean;
}

export type DropdownSidebarCompound = React.FC<DropdownSidebarProps> & {
  Trigger: typeof DropdownSidebarTrigger;
  Menu: typeof DropdownSidebarMenu;
  Item: typeof DropdownSidebarItem;
};

export const DropdownSidebar: DropdownSidebarCompound = ({
  children,
  width = "w-full",
  height = "h-auto",
  bgColor = "bg-transparent",
  rounded = true,
}) => {
  const [open, setOpen] = useState(false);
  const { sidebarCollapsed } = useUI();

  // 🔥 NUEVO: cerrar dropdown al colapsar sidebar
  useEffect(() => {
    if (sidebarCollapsed) {
      setOpen(false);
    }
  }, [sidebarCollapsed]);

  return (
    <DropdownSidebarContext.Provider value={{ open, setOpen }}>
      <div
        className={clsx(
          "transition-colors duration-200",
          width,
          height,
          bgColor,
          rounded && "rounded-md"
        )}
      >
        {children}
      </div>
    </DropdownSidebarContext.Provider>
  );
};

DropdownSidebar.Trigger = DropdownSidebarTrigger;
DropdownSidebar.Menu = DropdownSidebarMenu;
DropdownSidebar.Item = DropdownSidebarItem;