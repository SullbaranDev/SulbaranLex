import React from "react";
import { Button } from "../../../../ui/Buttons/Button/Button";
import { InputSearchDataTable } from "../../../../ui/Inputs/InputSearchDataTable/InputSearchDataTable";
import { Select } from "../../../../ui/Selects/Select/Select";
import { IoAdd } from "react-icons/io5";
import { useTable } from "../../../../../hooks/useTable";

interface TableHeaderProps {
  onAddCase?: () => void;
  filterOptions?: { label: string; value: string }[];
}

export const DataTableClienteHeader: React.FC<TableHeaderProps> = ({
  onAddCase,
  filterOptions = [],
}) => {
  const { searchQuery, selectedFilter, setSearch, setFilter } = useTable();

  return (
    <div className="flex flex-col gap-6 mb-6">
      {/* Título y Acción Principal */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Mis Casos</h2>
          <p className="text-sm text-gray-500">Consulta el progreso de tus trámites legales.</p>
        </div>
        <Button
          variant="primary"
          onClick={onAddCase}
          className="flex items-center gap-2 shadow-sm"
        >
          <IoAdd size={20} /> Nuevo Caso
        </Button>
      </div>

      {/* Barra de Filtros: Alineados al fondo para que las etiquetas queden arriba */}
      <div className="flex flex-col sm:flex-row items-end gap-4 w-full bg-gray-50/50 p-4 rounded-xl border border-gray-100">
        <div className="flex-1 w-full">
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1.5 ml-1">
            Buscar por título
          </label>
          <InputSearchDataTable
            placeholder="Buscar por nombre de caso..."
            defaultValue={searchQuery}
            onSearch={(value) => setSearch(value)}
            className="w-full bg-white"
          />
        </div>

        <div className="w-full sm:w-72">
          <Select
            label="Filtrar por estado"
            value={selectedFilter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full bg-white text-black"
          >
            <option value="">Todos los estados</option>
            {filterOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </div>
      </div>
    </div>
  );
};