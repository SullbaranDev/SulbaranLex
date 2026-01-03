"use server";
import prisma from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";
import { v2 as cloudinary } from 'cloudinary';
import { validateSession } from "../proxys/proxyAuthValidator";
import { can } from "@/src/lib/auth/permissions";
import { ActionResult } from "@/src/types/actions";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function saveDocumentUrl(data: { nombre: string; url: string; publicId: string; casoId: string; }): Promise<ActionResult> {
  try {
    const session = await validateSession(true, ['CLIENT', 'LAWYER', 'ADMIN']);
    if (!session) return { success: false, error: "No autorizado" };

    const caso = await prisma.caso.findUnique({
      where: { id: data.casoId },
      include: { cliente: { select: { userId: true } } }
    });

    if (!caso || !can.viewCase(session, caso.cliente.userId)) {
      return { success: false, error: "No tienes permiso para interactuar con este expediente." };
    }

    await prisma.documento.create({
      data: { 
        nombre: data.nombre,
        url: data.url,
        publicId: data.publicId,
        casoId: data.casoId,
        estado: "PENDIENTE" 
      }
    });

    revalidatePath(`/cliente/${data.casoId}/adjuntos`);
    return { success: true, message: "Documento guardado con éxito." };
  } catch (error) {
    return { success: false, error: "Error técnico al registrar el documento." };
  }
}

export async function deleteDocument(documentoId: string, casoId: string): Promise<ActionResult> {
  try {
    const session = await validateSession(true, ['CLIENT', 'LAWYER', 'ADMIN']);
    if (!session) return { success: false, error: "No autorizado" };

    const doc = await prisma.documento.findUnique({
      where: { id: documentoId },
      include: { caso: { include: { cliente: true } } }
    });

    if (!doc) return { success: false, error: "El documento no existe." };

    if (!can.manageDocument(session, doc.caso.cliente.userId)) {
      return { success: false, error: "No tienes permisos para eliminar este archivo." };
    }

    if (doc.publicId) {
      const resourceType = doc.url.match(/\.(pdf|doc|docx|xls|xlsx|zip)$/i) ? 'raw' : 'image';
      await cloudinary.uploader.destroy(doc.publicId, { resource_type: resourceType });
    }

    await prisma.documento.delete({ where: { id: documentoId } });

    revalidatePath(`/cliente/${casoId}/adjuntos`);
    return { success: true, message: "Archivo eliminado correctamente." };
  } catch (error) {
    return { success: false, error: "Error al intentar eliminar el archivo." };
  }
}

export async function getDocumentsByCasoId(casoId: string): Promise<ActionResult<any[]>> {
  try {
    const session = await validateSession(false, ['CLIENT', 'LAWYER', 'ADMIN']);
    if (!session) return { success: false, error: "No autorizado" };

    const caso = await prisma.caso.findUnique({
      where: { id: casoId },
      select: { cliente: { select: { userId: true } } }
    });

    if (!caso || !can.viewCase(session, caso.cliente.userId)) {
      return { success: false, error: "Acceso denegado." };
    }

    const documentos = await prisma.documento.findMany({
      where: { casoId },
      orderBy: { createdAt: 'desc' },
      select: { id: true, nombre: true, url: true, estado: true, createdAt: true }
    });

    return { success: true, data: documentos };
  } catch (error) {
    return { success: false, error: "Error al cargar documentos." };
  }
}