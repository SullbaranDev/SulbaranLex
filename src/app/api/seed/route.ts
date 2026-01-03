import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";
import bcrypt from "bcrypt";

export async function GET() {
  try {
    const password = await bcrypt.hash("abogado123", 12);

    // Crear Abogado 1
    const lawyer1 = await prisma.user.upsert({
      where: { email: "garcia@legal.com" },
      update: {},
      create: {
        username: "garcia_lawyer",
        email: "garcia@legal.com",
        password: password,
        firstName: "Carlos",
        lastName: "García",
        phone: "123456789",
        role: "LAWYER",
      },
    });

    // Crear Abogado 2
    const lawyer2 = await prisma.user.upsert({
      where: { email: "rodriguez@legal.com" },
      update: {},
      create: {
        username: "rodriguez_lawyer",
        email: "rodriguez@legal.com",
        password: password,
        firstName: "Ana",
        lastName: "Rodríguez",
        phone: "987654321",
        role: "LAWYER",
      },
    });

    return NextResponse.json({ 
      message: "Abogados creados con éxito", 
      data: [lawyer1.email, lawyer2.email] 
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}