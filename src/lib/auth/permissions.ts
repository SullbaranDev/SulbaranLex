import { SessionPayload } from "@/src/lib/session";

export const can = {
  // Documentos
  manageDocument: (session: SessionPayload, docOwnerUserId: string) => 
    session.role === 'ADMIN' || session.role === 'LAWYER' || session.id === docOwnerUserId,

  // Casos
  viewCase: (session: SessionPayload, caseOwnerUserId: string) => 
    session.role !== 'CLIENT' || session.id === caseOwnerUserId,

  editCaseStatus: (session: SessionPayload, assignedLawyerId: string | null) => 
    session.role === 'ADMIN' || (session.role === 'LAWYER' && session.id === assignedLawyerId),

  // Administración
  adminOnly: (session: SessionPayload) => session.role === 'ADMIN',
};