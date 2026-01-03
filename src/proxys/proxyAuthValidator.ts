import { cookies } from "next/headers";
import { decrypt, SessionPayload, UserRole } from "../lib/session";
import prisma from "@/src/lib/prisma";

/**
 * VALIDADOR DE SESIÓN (Capa de Seguridad para Server Actions)
 * @param checkDb Si es true, consulta la DB para verificar si el usuario sigue activo (uso en mutaciones).
 * @param allowedRoles Lista de roles permitidos para la acción.
 */
export async function validateSession(
  checkDb: boolean = false, 
  allowedRoles?: UserRole[]
): Promise<SessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("session")?.value;
    
    // 1. Verificación de existencia del token
    if (!token) return null;

    // 2. Desencriptado y verificación de integridad (Firma JWT)
    const session = await decrypt(token) as SessionPayload | null;
    if (!session?.id || !session.role) return null;

    // 3. 🛡️ CAPA DB: Verificación de Estado (Evita acceso a usuarios baneados con sesión abierta)
    if (checkDb) {
      const dbUser = await prisma.user.findUnique({
        where: { id: session.id },
        select: { isActive: true }
      });
      
      // Si el usuario no existe o ha sido desactivado, invalidamos
      if (!dbUser || dbUser.isActive === false) {
        return null;
      }
    }

    // 4. 🛡️ CAPA ROLES: Verificación de Autorización (RBAC)
    if (allowedRoles && !allowedRoles.includes(session.role)) {
      console.warn(`🚨 Intento de acceso no autorizado: Usuario ${session.id} con rol ${session.role} intentó una acción restringida a [${allowedRoles.join(', ')}]`);
      return null;
    }

    // Retornamos la sesión tipada lista para usar en el Action
    return session; 
    
  } catch (error) {
    // Cualquier error en el proceso (token corrupto, expirado, etc.) resulta en null
    console.error("Error en validateSession:", error);
    return null;
  }
}