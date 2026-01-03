export type CaseStatus = "ABIERTO" | "CERRADO" | "EN_PROCESO" | "PENDIENTE";

export interface Case {
  id: string;
  title: string;
  client: string;
  lawyer: string;
  status: CaseStatus;
  createdAt: string;
}