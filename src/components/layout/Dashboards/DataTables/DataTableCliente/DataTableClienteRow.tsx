import React from "react";
import { Badge } from "../../../../ui/Badge/Badge";
import { Button } from "../../../../ui/Buttons/Button/Button";
import { useUI } from "../../../../../hooks/useUI";
import { IoEyeSharp, IoDocumentAttach } from "react-icons/io5";
import clsx from "clsx";
import type { Case } from "./DataTableCliente.types";

interface DataTableRowProps {
  row: Case;
  isClientView?: boolean;
  onViewDetails: (row: Case) => void;
  onManageDocs: (row: Case) => void;
  onDelete?: (id: string) => void; // Solo para abogados/admin
}

export const DataTableClienteRow: React.FC<DataTableRowProps> = ({
  row,
  isClientView,
  onViewDetails,
  onManageDocs,
  onDelete,
}) => {
  const { selectedRows } = useUI();
  const isSelected = selectedRows.includes(row.id);

  const getBadgeVariant = (status: string) => {
    const variants: Record<string, "success" | "danger" | "warning" | "primary"> = {
      ABIERTO: "success",
      CERRADO: "danger",
      EN_PROCESO: "warning",
    };
    return variants[status] || "primary";
  };
  console.log("Rendering row for case:", row);

  return (
    <tr className={clsx("transition-colors", isSelected ? "bg-blue-50" : "hover:bg-gray-50")}>
      <td className="px-3 py-4 text-sm font-medium text-gray-900">{row.id}</td>
      <td className="px-3 py-4 text-sm text-gray-700">{row.title}</td>
      <td className="px-3 py-4 text-sm text-gray-600">{row.lawyer}</td>
      <td className="px-3 py-4">
        <Badge variant={getBadgeVariant(row.status)}>
          {row.status.replace("_", " ")}
        </Badge>
      </td>
      <td className="px-3 py-4 text-sm text-gray-500">{row.createdAt}</td>
      
      <td className="px-3 py-4 flex gap-2">
        <Button variant="primary" size="sm" onClick={() => onViewDetails(row)}>
          <IoEyeSharp className="mr-1" /> Detalles
        </Button>
        <Button variant="secondary" size="sm" onClick={() => onManageDocs(row)}>
          <IoDocumentAttach className="mr-1" /> Docs
        </Button>
        {!isClientView && onDelete && (
          <Button variant="danger" size="sm" onClick={() => onDelete(row.id)}>
            Eliminar
          </Button>
        )}
      </td>
    </tr>
  );
};