import { useRef, useState, type ReactNode } from "react";
import clsx from "clsx";
import { DropdownContext } from "./DropdownContext";
import { DropdownTrigger } from "./DropdownTrigger";
import { DropdownMenu } from "./DropdownMenu";
import { DropdownItem } from "./DropdownItem";

export interface DropdownRootProps {
  children: ReactNode;
  bgColor?: string;       // fondo del contenedor
  hoverBgColor?: string;  // hover del contenedor
  rounded?: boolean;
}

export type DropdownCompound = React.FC<DropdownRootProps> & {
  Trigger: typeof DropdownTrigger;
  Menu: typeof DropdownMenu;
  Item: typeof DropdownItem;
};

export const Dropdown: DropdownCompound = ({ children, bgColor = "bg-transparent", hoverBgColor = "hover:bg-gray-100/40", rounded = true }) => {
  const [open, setOpen] = useState(false);
  const closeTimeout = useRef<number | null>(null);

  const handleMouseEnter = () => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeout.current = window.setTimeout(() => setOpen(false), 150);
  };

  return (
    <DropdownContext.Provider value={{ open, setOpen }}>
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={clsx(
          "relative inline-block transition-colors duration-200",
          bgColor,
          hoverBgColor,
          rounded && "rounded-md"
        )}
      >
        {children}
      </div>
    </DropdownContext.Provider>
  );
};

Dropdown.Trigger = DropdownTrigger;
Dropdown.Menu = DropdownMenu;
Dropdown.Item = DropdownItem;
