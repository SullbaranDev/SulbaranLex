import clsx from "clsx";
import { Button } from "../../ui/Buttons/Button";
import { Badge } from "../../ui/Badge/Badge";
import { Dropdown } from "../../ui/Dropdowns/DropDownNav/Dropdown";
import { InputSearch } from "../../ui/Inputs/InputSearch/InputSearch";
import { FaBell, FaUserCircle, FaSignOutAlt } from "react-icons/fa";

export interface NavbarProps {
  /** Layout */
  height?: string;
  sticky?: boolean;
  fixed?: boolean;

  /** Styles */
  bgColor?: string;
  borderColor?: string;
  textColor?: string;

  /** Search */
  showSearch?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  height = "h-16",
  sticky = true,
  fixed = false,
  bgColor = "bg-white",
  borderColor = "border-gray-200",
  textColor = "text-gray-800",
  showSearch = true,
}) => {
  return (
    <header
      className={clsx(
        "w-full flex items-center px-4 gap-4 border-b z-40",
        height,
        bgColor,
        borderColor,
        textColor,
        sticky && "sticky top-0",
        fixed && "fixed top-0 left-0"
      )}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <span className="font-semibold text-lg">Mi App</span>
      </div>

      {/* Search */}
      {showSearch && (
        <div className="max-w-sm w-full">
          <InputSearch
            width="w-64"
            onSearch={(query) => {
              console.log("Buscar:", query);
            }}
          />
        </div>
      )}

      {/* Right */}
      <div className="ml-auto flex items-center gap-3">
        {/* Notifications */}
        <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
          <FaBell />
          <Badge
            variant="danger"
            size="sm"
            className="absolute -top-1 -right-1"
          >
            3
          </Badge>
        </button>

        {/* User menu */}
        <Dropdown>
          <Dropdown.Trigger className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 rounded-md">
            <FaUserCircle className="text-xl" />
            <span className="text-sm font-medium">Juan Pérez</span>
          </Dropdown.Trigger>

          <Dropdown.Menu className="right-0 mt-2 w-44">
            <Dropdown.Item>Perfil</Dropdown.Item>
            <Dropdown.Item>Configuración</Dropdown.Item>
            <Dropdown.Item className="text-red-600">
              <span className="flex items-center gap-2">
                <FaSignOutAlt />
                Cerrar sesión
              </span>
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

        {/* Logout button */}
        <Button variant="danger" size="sm">
          Logout
        </Button>
      </div>
    </header>
  );
};