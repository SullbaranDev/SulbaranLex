import type { FC } from "react";
import { DropdownSidebar } from "./DropdownSidebar";
import { DropdownSidebarTrigger } from "./DropdownSidebarTrigger";
import { DropdownSidebarMenu } from "./DropdownSidebarMenu";
import { DropdownSidebarItem } from "./DropdownSidebarItem";

export interface DropdownSidebarRootProps {
  children: React.ReactNode;
  bgColor?: string;
  hoverBgColor?: string;
  rounded?: boolean;
}

export interface DropdownSidebarCompound extends FC<DropdownSidebarRootProps> {
  Trigger: typeof DropdownSidebarTrigger;
  Menu: typeof DropdownSidebarMenu;
  Item: typeof DropdownSidebarItem;
}

export const Dropdown: DropdownSidebarCompound = DropdownSidebar;