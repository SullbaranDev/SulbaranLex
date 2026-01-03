import type { FC } from "react";
import { DropdownTrigger } from "./DropdownTrigger";
import { DropdownMenu } from "./DropdownMenu";
import { DropdownItem } from "./DropdownItem";

export interface DropdownRootProps {
  children: React.ReactNode;
  bgColor?: string;
  hoverBgColor?: string;
  rounded?: boolean;
}

export interface DropdownCompound extends FC<DropdownRootProps> {
  Trigger: typeof DropdownTrigger;
  Menu: typeof DropdownMenu;
  Item: typeof DropdownItem;
}