import React, { useState } from "react";
import { Button } from "@/components/ui/Buttons/Button/Button";
import { InputSearch } from "@/components/ui/Inputs/InputSearch/InputSearch";
import { Select } from "@/components/ui/Select/Select";
import { IoAdd, IoDownload, IoCloudUpload } from "react-icons/io5";
import clx from "clsx";
import { useTable } from "@/hooks/useTable";

interface FilterOption {
  label: string;
  value: string;
}

interface TableHeaderProps {
  onAddCase?: () => void;
  onExport?: () => void;
  onImport?: () => void;
  filterOptions?: FilterOption[];
}

export const TableHeader: React.FC<TableHeaderProps> = ({
  onAddCase,
  onExport,
  onImport,
  filterOptions = [],
}) => {
  const { searchQuery, selectedFilter, setSearch, setFilter } = useTable();
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
      {/* Botones de acción */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <Button
          variant="primary"
          onClick={onAddCase}
          className="flex items-center gap-1 transform transition-transform duration-150 hover:scale-105"
        >
          <IoAdd /> Agregar caso
        </Button>
        <Button
          variant="secondary"
          onClick={onExport}
          className="flex items-center gap-1 transform transition-transform duration-150 hover:scale-105"
        >
          <IoDownload /> Exportar
        </Button>
        <Button
          variant="secondary"
          onClick={onImport}
          className="flex items-center gap-1 transform transition-transform duration-150 hover:scale-105"
        >
          <IoCloudUpload /> Importar
        </Button>
      </div>

      {/* Search + Filtros */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full md:w-auto">
        <InputSearch
          placeholder="Buscar casos por nombre, cliente o estado..."
          defaultValue={searchQuery}
          onSearch={(value) => setSearch(value)}
          className="w-full md:w-64 transition-opacity duration-300"
        />

        {filterOptions.length > 0 && (
          <div
            className={clx(
              "transition-all duration-200 ease-out",
              filterOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"
            )}
          >
            <Select
              label="Filtrar por estado"
              value={selectedFilter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full md:w-48"
            >
              <option value="">Todos</option>
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </Select>
          </div>
        )}

        {filterOptions.length > 0 && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setFilterOpen(!filterOpen)}
            className="mt-2 sm:mt-0"
          >
            {filterOpen ? "Cerrar filtros" : "Abrir filtros"}
          </Button>
        )}
      </div>
    </div>
  );
};