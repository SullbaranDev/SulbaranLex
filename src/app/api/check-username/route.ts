import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  if (!username) return NextResponse.json(true);

  try {
    const user = await prisma.user.findUnique({
      where: { username },
    });

    // Si el usuario no existe (user === null), el nombre está disponible (true)
    return NextResponse.json(!user);
  } catch (error) {
    return NextResponse.json(false);
  }
}