"use client";
import { type ReactNode, useEffect, useRef } from "react";
import clsx from "clsx";
import { Badge } from "../../../ui/Badge/Badge";
import { SidebarItem } from "./SideBarItem";
import { DropdownSidebarItem } from "../../../ui/Dropdowns/DropDownSideBar/DropdownSidebarItem";
import { FaHome, FaUser, FaCog, FaBell, FaBars } from "react-icons/fa";
import { useUI } from "../../../../hooks/useUI";
import { AuthGuard } from "@/src/components/auth/AuthGuard";

export interface SidebarLayoutProps {
  children?: ReactNode;
  collapsedWidth?: string;
  expandedWidth?: string;
  bgColor?: string;
  textColor?: string;
  itemBgColor?: string;
  itemHoverBgColor?: string;
  itemTextColor?: string;
  itemHeight?: string;
  dropdownBgColor?: string;
  dropdownItemHoverBgColor?: string;
}

export const SidebarLayout: React.FC<SidebarLayoutProps> = ({
  collapsedWidth = "w-24",
  expandedWidth = "w-64",
  bgColor = "bg-blue-500",
  textColor = "text-white",
  itemBgColor = "bg-blue-800",
  itemHoverBgColor = "hover:bg-blue-600",
  itemTextColor = "text-white",
  itemHeight = "h-12",
  dropdownBgColor = "bg-blue-800",
  dropdownItemHoverBgColor = "hover:bg-blue-700",
}) => {
  const { sidebarCollapsed, setSidebarCollapsed, toggleSidebarCollapsed } =
    useUI();
  const initialized = useRef(false);

  // Inicialmente colapsado al montar
  useEffect(() => {
    if (!initialized.current) {
      setSidebarCollapsed(true);
      initialized.current = true;
    }
  }, [setSidebarCollapsed]);

  // Auto-collapse solo si <1140px, pero no forzar expandir en ≥1140px
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1140 && !sidebarCollapsed) {
        setSidebarCollapsed(true);
      }
      // No hacemos nada si es >=1140px, el usuario controla
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [sidebarCollapsed, setSidebarCollapsed]);

  return (
    <aside
      className={clsx(
        "h-screen flex flex-col transition-all duration-300 overflow-visible shrink-0",
        bgColor,
        textColor,
        sidebarCollapsed ? collapsedWidth : expandedWidth
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-center gap-4 px-4 py-4 border-b border-gray-700">
        {!sidebarCollapsed ? (
          <span className="font-semibold text-lg">Dashboard</span>
        ) : null}
        <button
          onClick={toggleSidebarCollapsed}
          className="text-gray-400 hover:text-white"
        >
          <FaBars />
        </button>
      </div>

      {/* Navigation */}

      <AuthGuard allowedRoles={["CLIENT"]}>
        <nav className="flex-1 px-1 py-4 flex flex-col gap-2 overflow-y-auto">
          <SidebarItem
            icon={<FaHome />}
            label="Inicio"
            collapsed={sidebarCollapsed}
            itemBgColor={itemBgColor}
            itemHoverBgColor={itemHoverBgColor}
            itemTextColor={itemTextColor}
            itemHeight={itemHeight}
            centered={sidebarCollapsed}
          />

          <SidebarItem
            icon={<FaUser />}
            label="Usuarios"
            collapsed={sidebarCollapsed}
            dropdown
            itemBgColor={itemBgColor}
            itemHoverBgColor={itemHoverBgColor}
            itemTextColor={itemTextColor}
            itemHeight={itemHeight}
            dropdownBgColor={dropdownBgColor}
            centered={sidebarCollapsed}
          >
            <DropdownSidebarItem
              textColor="text-gray-300"
              hoverBgColor={dropdownItemHoverBgColor}
            >
              Lista de usuarios
            </DropdownSidebarItem>
            <DropdownSidebarItem
              textColor="text-gray-300"
              hoverBgColor={dropdownItemHoverBgColor}
            >
              Roles
            </DropdownSidebarItem>
          </SidebarItem>

          <SidebarItem
            icon={<FaBell />}
            label={
              <span className="flex items-center gap-2">
                Notificaciones
                <Badge variant="danger" size="sm">
                  3
                </Badge>
              </span>
            }
            collapsed={sidebarCollapsed}
            itemBgColor={itemBgColor}
            itemHoverBgColor={itemHoverBgColor}
            itemTextColor={itemTextColor}
            itemHeight={itemHeight}
            centered={sidebarCollapsed}
          />

          <SidebarItem
            icon={<FaCog />}
            label="Configuración"
            collapsed={sidebarCollapsed}
            dropdown
            itemBgColor={itemBgColor}
            itemHoverBgColor={itemHoverBgColor}
            itemTextColor={itemTextColor}
            itemHeight={itemHeight}
            dropdownBgColor={dropdownBgColor}
            centered={sidebarCollapsed}
          >
            <DropdownSidebarItem
              textColor="text-gray-300"
              hoverBgColor={dropdownItemHoverBgColor}
            >
              Perfil
            </DropdownSidebarItem>
            <DropdownSidebarItem
              textColor="text-gray-300"
              hoverBgColor={dropdownItemHoverBgColor}
            >
              Seguridad
            </DropdownSidebarItem>
          </SidebarItem>
        </nav>
      </AuthGuard>
    </aside>
  );
};
