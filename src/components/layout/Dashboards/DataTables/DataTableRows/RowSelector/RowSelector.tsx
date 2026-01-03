import React from "react";
import { Checkbox } from "@/components/ui/Checkbox/CheckBox";
import { useUI } from "@/hooks/useUI";
import type { RowSelectorProps } from "./RowSelector.types";

export const RowSelector: React.FC<RowSelectorProps> = ({ rowId, allRowIds }) => {
  const { selectedRows, toggleRow, selectAllRows, clearSelectedRows } = useUI();

  // Determina si todas las filas están seleccionadas
  const allSelected = allRowIds?.every(id => selectedRows.includes(id)) ?? false;

  // Checkbox en header → seleccionar todas las filas
  if (rowId === "header") {
    const handleChange = () => {
      if (allSelected) {
        clearSelectedRows(); // Deselecciona todas
      } else if (allRowIds) {
        selectAllRows(allRowIds); // Selecciona todas
      }
    };

    return (
      <Checkbox
        label=""
        name="header-checkbox"
        helperText={undefined}
        error={undefined}
        disabled={false}
        checked={allSelected}
        onChange={handleChange}
      />
    );
  }

  // Checkbox para fila individual
  return (
    <Checkbox
      label=""
      name={`row-${rowId}`}
      helperText={undefined}
      error={undefined}
      disabled={false}
      checked={selectedRows.includes(rowId)}
      onChange={() => toggleRow(rowId)}
    />
  );
};