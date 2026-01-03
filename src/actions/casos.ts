"use server";

import prisma from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";
import { EstadoCaso } from "@prisma/client";
import { validateSession } from "../proxys/proxyAuthValidator";
import { casoSchema, CasoFormData } from "@/src/lib/schemas/caso";
import { can } from "@/src/lib/auth/permissions";
import { ActionResult } from "@/src/types/actions"; // 🛡️ Importamos el nuevo estándar

/**
 * CREAR CASO (Iniciado por Cliente o Admin)
 */
export async function createCaso(rawData: CasoFormData): Promise<ActionResult<{ id: string }>> {
  try {
    // 🛡️ CAPA 1: Validación de identidad obligatoria en escritura.
    // El Middleware ya protegió la ruta, pero aquí garantizamos que la 
    // base de datos no sea tocada por una sesión revocada o un bot.
    const session = await validateSession(true, ['CLIENT', 'ADMIN']);
    if (!session) return { success: false, error: "No autorizado." };

    // 🛡️ CAPA 2: Validación estructural (Zod)
    const validation = casoSchema.safeParse(rawData);
    if (!validation.success) {
      return { 
        success: false, 
        error: "Datos inválidos.",
        validationErrors: validation.error.flatten().fieldErrors 
      };
    }

    // 🛡️ CAPA 3: Validación de Negocio (Integridad Referencial)
    // Buscamos el perfil usando el ID de la sesión, no un ID enviado por el cliente.
    const perfilCliente = await prisma.cliente.findUnique({
      where: { userId: session.id },
      select: { id: true } // Solo necesitamos el ID del perfil
    });

    if (!perfilCliente) {
      return { success: false, error: "No se encontró un perfil de cliente activo." };
    }

    // 4. Ejecución atómica
    const nuevoCaso = await prisma.caso.create({
  data: {
    ...validation.data,
    estado: EstadoCaso.PENDIENTE,
    clienteId: perfilCliente.id,

  },
});

    revalidatePath(`/cliente/${session.id}/dashboard`);
    
    return { 
      success: true, 
      data: { id: nuevoCaso.id },
      message: "Caso creado con éxito." 
    };
  } catch (error) {
    console.error("Critical Case Creation Error:", error);
    return { success: false, error: "Error interno al procesar la solicitud." };
  }
}



export async function markCaseAsRead(id: string) {
  try {
    await prisma.caso.update({
      where: { id },
      data: { tieneNovedades: false },
    });
    // Forzamos a Next.js a refrescar los datos del dashboard
    revalidatePath("/cliente/[id]/dashboard", "page"); 
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}

/**
 * ASIGNAR O ACEPTAR CASO (Unificado)
 */
export async function asignarCasoAction(formData: FormData): Promise<ActionResult> {
  try {
    // 1. Validación de Sesión Staff
    const session = await validateSession(true, ['LAWYER', 'ADMIN']);
    if (!session) return { success: false, error: "No autorizado." };

    const casoId = formData.get("casoId") as string;
    const notaTexto = formData.get("nota") as string;
    const targetAbogadoId = formData.get("abogadoId") as string;

    // 2. Verificación de Estado (Protección contra doble asignación)
    const caso = await prisma.caso.findUnique({ 
      where: { id: casoId },
      select: { estado: true, titulo: true } 
    });

    if (!caso) return { success: false, error: "El expediente no existe." };
    
    if (session.role === 'LAWYER' && caso.estado !== EstadoCaso.PENDIENTE) {
      return { success: false, error: "Este caso ya ha sido tomado por otro abogado." };
    }

    // 3. Determinar el abogado final (Blindaje de ID)
    const finalAbogadoId = session.role === 'ADMIN' ? targetAbogadoId : session.id;

    if (!finalAbogadoId) return { success: false, error: "Debe especificar un abogado válido." };

    // 4. Actualización
    await prisma.caso.update({
      where: { id: casoId },
      data: {
        estado: EstadoCaso.ABIERTO,
        abogadoId: finalAbogadoId,
        notas: notaTexto || undefined,
        tieneNovedades: true,
      },
    });

    // 5. Revalidaciones
    revalidatePath('/abogado');
    revalidatePath(`/abogado/${finalAbogadoId}`);
    revalidatePath('/admin/casos');
    
    return { 
      success: true, 
      message: `Caso "${caso.titulo}" asignado correctamente.` 
    };

  } catch (error) {
    console.error("Error en asignarCaso:", error);
    return { success: false, error: "Error interno al procesar la asignación." };
  }
}

/**
 * ACTUALIZAR ESTADO DEL CASO (Durante la gestión)
 */
export async function updateCasoEstado(casoId: string, nuevoEstado: EstadoCaso): Promise<ActionResult> {
  try {
    // 1. Validación de Identidad
    const session = await validateSession(true, ['LAWYER', 'ADMIN']);
    if (!session) return { success: false, error: "Sesión no válida." };

    // 2. Obtención de datos para permisos
    const caso = await prisma.caso.findUnique({
      where: { id: casoId },
      select: { abogadoId: true, cliente: { select: { userId: true } } }
    });

    if (!caso) return { success: false, error: "El caso no existe." };

    // 3. Verificación de permisos (Motor 'can')
    if (!can.editCaseStatus(session, caso.abogadoId)) {
      console.warn(`🚨 Acceso denegado en updateCasoEstado: User ${session.id} -> Caso ${casoId}`);
      return { success: false, error: "No tienes permiso para modificar este caso." };
    }

    // 4. Ejecución
    await prisma.caso.update({
      where: { id: casoId },
      data: { estado: nuevoEstado, tieneNovedades: true},
    });

    // 5. Revalidaciones
    revalidatePath(`/abogado/${session.id}`);
    revalidatePath(`/cliente/${caso.cliente.userId}/dashboard`);
    revalidatePath(`/admin/casos`);

    return { success: true, message: `Estado actualizado a ${nuevoEstado} con éxito.` };
  } catch (error) {
    console.error("Error al actualizar estado del caso:", error);
    return { success: false, error: "Error interno del servidor al actualizar." };
  }
}