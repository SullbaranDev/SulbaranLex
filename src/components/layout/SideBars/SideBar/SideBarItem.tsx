import { type ReactNode } from "react";
import clsx from "clsx";
import { Button } from "../../../ui/Buttons/Button/Button";
import { DropdownSidebar as Dropdown } from "../../../ui/Dropdowns/DropDownSideBar/DropdownSidebar";
import { useUI } from "../../../../hooks/useUI";

export interface SidebarItemProps {
  icon: ReactNode;
  label?: ReactNode;
  collapsed?: boolean;
  dropdown?: boolean;
  children?: ReactNode;
  itemBgColor?: string;
  itemHoverBgColor?: string;
  itemTextColor?: string;
  itemHeight?: string;
  dropdownBgColor?: string;
  dropdownItemHoverBgColor?: string;
  centered?: boolean;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
  icon,
  label,
  collapsed = false,
  dropdown = false,
  children,
  itemBgColor,
  itemHoverBgColor = "hover:bg-gray-700",
  itemTextColor = "text-white",
  itemHeight = "h-12",
  dropdownBgColor = "bg-blue-800",
  centered = false,
}) => {
  const { setSidebarCollapsed } = useUI();

  if (dropdown) {
    return (
      <Dropdown>
        <Dropdown.Trigger
          bgColor={itemBgColor}
          hoverBgColor={itemHoverBgColor}
          textColor={itemTextColor}
          height={itemHeight}
          className={clsx(
            "gap-3",
            centered ? "justify-center" : "justify-start"
          )}
          onTrigger={() => {
            if (collapsed) {
              setSidebarCollapsed(false);
              return true; // abre dropdown inmediatamente
            }
          }}
        >
          {icon}
          {!collapsed && label}
        </Dropdown.Trigger>

        <Dropdown.Menu bgColor={dropdownBgColor}>{children}</Dropdown.Menu>
      </Dropdown>
    );
  }

  return (
    <Button
      className={clsx(
        "w-full gap-3",
        centered ? "justify-center" : "justify-start",
        itemBgColor,
        itemHoverBgColor,
        itemTextColor,
        itemHeight
      )}
    >
      {icon}
      {!collapsed && label}
    </Button>
  );
};
