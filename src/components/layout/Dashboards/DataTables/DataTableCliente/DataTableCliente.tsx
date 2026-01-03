import React, { useEffect } from "react";
import { CardCRMLegal } from "../../../../ui/Cards/CardCRMLegal";
import { DataTableClienteHeader } from "./DataTableClienteHeader";
import { DataTableClienteRow } from "./DataTableClienteRow";
import { EmptyState } from "../../../../ui/EmptyState/EmptyState";
import { ErrorState } from "../../../../ui/ErrorState/ErrorState";
import { PaginationAnimated } from "../../../../ui/Pagination/PaginationAnimated/PaginationAnimated";
import { usePagination } from "../../../../../hooks/usePagination";
import { useUI } from "./../../../../../hooks/useUI";
import { useTable } from "../../../../../hooks/useTable";
import type { Case } from "./DataTableCliente.types";

interface DataTableProps {
  data: Case[];
  loading?: boolean;
  error?: string | null;
  onViewDetails: (row: Case) => void;
  onManageDocs: (row: Case) => void;
}

export const DataTableCliente: React.FC<DataTableProps> = ({
  data,
  loading = false,
  error = null,
  onViewDetails,
  onManageDocs,
}) => {
  const { openModal } = useUI();
  const { searchQuery, selectedFilter } = useTable();

  const filteredData = data.filter((item) => {
    const matchesSearch = !searchQuery || item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = !selectedFilter || item.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const pagination = usePagination({
    total: filteredData.length,
    initialPageSize: 10,
  });

  useEffect(() => {
    if (pagination.page > Math.ceil(filteredData.length / pagination.pageSize)) {
      pagination.setPage(1);
    }
  }, [filteredData.length, pagination]);

  const currentData = filteredData.slice(
    (pagination.page - 1) * pagination.pageSize,
    pagination.page * pagination.pageSize
  );

  return (
    <CardCRMLegal className="p-5">
      <DataTableClienteHeader
        onAddCase={() => openModal("add-case")}
        filterOptions={[
          { label: "Abierto", value: "ABIERTO" },
          { label: "Cerrado", value: "CERRADO" },
          { label: "En Proceso", value: "EN_PROCESO" },
          { label: "Pendiente", value: "PENDIENTE" },
        ]}
      />

      {error && <ErrorState description={error} onRetry={() => window.location.reload()} />}
      {!loading && !error && currentData.length === 0 && <EmptyState />}

      {!loading && !error && currentData.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-gray-100">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Título</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Abogado</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-4 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Fecha</th>
                <th className="px-4 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {currentData.map((row) => (
                <DataTableClienteRow
                  key={row.id}
                  row={row}
                  isClientView={true}
                  onViewDetails={onViewDetails}
                  onManageDocs={onManageDocs}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {currentData.length > 0 && (
        <div className="mt-4">
          <PaginationAnimated pagination={pagination} />
        </div>
      )}
    </CardCRMLegal>
  );
};