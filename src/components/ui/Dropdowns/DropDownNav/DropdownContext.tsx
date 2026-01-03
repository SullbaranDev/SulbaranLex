import { createContext, useContext } from "react";

interface DropdownContextProps {
  open: boolean;
  setOpen: (value: boolean) => void;
}

export const DropdownContext = createContext<DropdownContextProps | null>(null);

export const useDropdown = () => {
  const context = useContext(DropdownContext);
  if (!context) {
    throw new Error("Dropdown components must be used inside <Dropdown>");
  }
  return context;
};