import type { CaseStatus } from "../../layout/Dashboards/DataTables/DataTableCliente/DataTableCliente.types";

export interface CaseFormValues {
  titulo: string;
  cliente: string;
  abogado: string;
  estado: CaseStatus;
}