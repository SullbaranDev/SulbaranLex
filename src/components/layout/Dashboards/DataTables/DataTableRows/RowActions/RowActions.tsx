import React from "react";
import { Button } from "@/components/ui/Buttons/Button/Button";
import { useUI } from "@/hooks/useUI";

interface RowActionsProps {
  onDelete: () => void;
}

export const RowActions: React.FC<RowActionsProps> = ({ onDelete }) => {
  const { selectedRows } = useUI();

  if (selectedRows.length === 0) return null;

  return (
    <div className="flex gap-2 mb-3 p-2 bg-gray-50 rounded border">
      <Button
        variant="danger"
        size="sm"
        onClick={onDelete}
      >
        Eliminar {selectedRows.length} seleccionado(s)
      </Button>
      <Button
        variant="primary"
        size="sm"
        onClick={() => console.log("Exportar filas:", selectedRows)}
      >
        Exportar {selectedRows.length} seleccionado(s)
      </Button>
    </div>
  );
};