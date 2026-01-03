import React, { createContext, useContext, useState } from "react";

interface DropdownSidebarContextValue {
  open: boolean;
  setOpen: (value: boolean) => void;
}

export const DropdownSidebarContext =
  createContext<DropdownSidebarContextValue | null>(null);

export const DropdownSidebarProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <DropdownSidebarContext.Provider value={{ open, setOpen }}>
      {children}
    </DropdownSidebarContext.Provider>
  );
};

export const useDropdownSidebar = () => {
  const ctx = useContext(DropdownSidebarContext);
  if (!ctx) {
    throw new Error("useDropdownSidebar must be used inside DropdownSidebar");
  }
  return ctx;
};