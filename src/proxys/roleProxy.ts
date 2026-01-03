import { SessionPayload } from "@/src/lib/session";

export const verifyAdmin = (s: SessionPayload | null) => s?.role === 'ADMIN';
export const verifyAbogado = (s: SessionPayload | null) => s?.role === 'LAWYER' || s?.role === 'ADMIN';
export const verifyCliente = (s: SessionPayload | null) => s?.role === 'CLIENT' || s?.role === 'ADMIN';