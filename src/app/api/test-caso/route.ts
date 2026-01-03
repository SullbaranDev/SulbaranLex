import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";

export async function GET() {
  try {
    // 1. Buscamos al primer cliente y al primer abogado que existan
    const cliente = await prisma.cliente.findFirst();
    const abogado = await prisma.user.findFirst({ where: { role: "LAWYER" } });

    if (!cliente || !abogado) {
      return NextResponse.json({ error: "Faltan datos en la DB" });
    }

    // 2. Creamos un caso que los vincule
    const nuevoCaso = await prisma.caso.create({
      data: {
        titulo: "Divorcio Express - Prueba",
        descripcion: "Caso de prueba generado para verificar el dashboard",
        estado: "ABIERTO",
        clienteId: cliente.id,
        abogadoId: abogado.id,
      },
    });

    return NextResponse.json({ message: "Caso creado", caso: nuevoCaso });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}