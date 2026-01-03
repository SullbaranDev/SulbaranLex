import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");

  if (!email) return NextResponse.json(true);

  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Si no hay usuario con ese email, está disponible
    return NextResponse.json(!user);
  } catch (error) {
    return NextResponse.json(false);
  }
}