// src/lib/get-auth-user.ts
import { validateSession } from "@/src/proxys/proxyAuthValidator";
import prisma from "@/src/lib/prisma";
import { cache } from "react";

/**
 * Obtiene el usuario autenticado y sus datos de DB.
 * Usamos 'cache' de React para que si llamas a esta función 
 * varias veces en la misma página, solo haga UNA consulta a la DB.
 */
export const getAuthUser = cache(async () => {
  const session = await validateSession();

  if (!session) return null;

  try {
    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: {
        id: true,
        username: true,
        email: true,
        role: true,
        firstName: true,
        lastName: true,
        isActive: true,
        // Traemos el perfil de cliente o abogado si existe
        perfilCliente: true,
        especialidad: true,
      }
    });

    if (!user || !user.isActive) return null;

    return user;
  } catch (error) {
    return null;
  }
});