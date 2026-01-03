"use server";
import prisma from "@/src/lib/prisma";
import { AreaDerecho, Role } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { validateSession } from "../proxys/proxyAuthValidator";
import { ActionResult } from "@/src/types/actions";

export async function updateUserStatus(targetUserId: string, status: boolean, reason?: string): Promise<ActionResult> {
  try {
    const session = await validateSession(true, [Role.ADMIN]);
    if (!session || session.id === targetUserId) return { success: false, error: "Acción no permitida." };

    const targetUser = await prisma.user.findUnique({ where: { id: targetUserId }, select: { role: true } });
    if (targetUser?.role === Role.ADMIN) return { success: false, error: "No puedes modificar a otro admin." };

    await prisma.user.update({
      where: { id: targetUserId },
      data: { isActive: status, banReason: status ? null : (reason || "Desactivado por administración") },
    });

    revalidatePath("/admin/usuarios");
    return { success: true, message: status ? "Activado" : "Desactivado" };
  } catch (error) {
    return { success: false, error: "Error en el servidor." };
  }
}

export async function ascenderAAbogado(userId: string, especialidad: AreaDerecho): Promise<ActionResult> {
  try {
    const session = await validateSession(true, [Role.ADMIN]);
    if (!session) return { success: false, error: "No autorizado" };

    const targetUser = await prisma.user.findUnique({ where: { id: userId }, include: { perfilCliente: true } });
    if (targetUser?.role !== Role.CLIENT || !targetUser.perfilCliente) {
      return { success: false, error: "El usuario no es elegible para ascenso." };
    }

    await prisma.$transaction([
      prisma.user.update({ where: { id: userId }, data: { role: Role.LAWYER, especialidad } }),
      prisma.cliente.delete({ where: { userId } })
    ]);

    revalidatePath("/admin/usuarios");
    return { success: true, message: "Usuario ascendido con éxito." };
  } catch (error) {
    return { success: false, error: "Error crítico en la transacción." };
  }
}