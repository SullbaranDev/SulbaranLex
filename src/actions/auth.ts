"use server";
import prisma from "@/src/lib/prisma";
import bcrypt from "bcrypt";
import { cookies, headers } from "next/headers";
import { registerSchema, RegisterFormData } from "@/src/lib/schemas/auth";
import { redirect } from "next/navigation";
import { encrypt, SessionPayload, SESSION_COOKIE_OPTIONS } from "@/src/lib/session";
import { Role } from "@prisma/client";
import { ActionResult } from "@/src/types/actions";

async function checkRateLimit(ip: string, type: "LOGIN" | "REGISTER", limit: number, windowInMinutes: number) {
  const windowStart = new Date(Date.now() - windowInMinutes * 60 * 1000);
  const count = await prisma.authActivity.count({
    where: { ip, type, createdAt: { gte: windowStart } },
  });
  return { isBlocked: count >= limit };
}

export async function registerUser(rawData: RegisterFormData): Promise<ActionResult<{ userId: string }>> {
  const headerStore = await headers();
  const ip = headerStore.get("x-forwarded-for") ?? "127.0.0.1";

  const { isBlocked } = await checkRateLimit(ip, "REGISTER", 2, 1440);
  if (isBlocked) return { success: false, error: "Límite de registros diario alcanzado." };

  const validation = registerSchema.safeParse(rawData);
  if (!validation.success) {
    return { 
      success: false, 
      error: "Error de validación", 
      validationErrors: validation.error.flatten().fieldErrors 
    };
  }

  const data = validation.data;

  try {
    const hashedPassword = await bcrypt.hash(data.password, 12);
    const newUser = await prisma.$transaction(async (tx) => {
      const existing = await tx.user.findFirst({
        where: { OR: [{ email: data.email }, { username: data.username }] },
      });
      if (existing) throw new Error("El email o usuario ya están registrados.");

      return await tx.user.create({
        data: {
          username: data.username,
          email: data.email,
          password: hashedPassword,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          role: Role.CLIENT,
          perfilCliente: {
            create: {
              nombreCompleto: `${data.firstName} ${data.lastName}`,
              email: data.email,
              telefono: data.phone,
            },
          },
        },
      });
    });

    await prisma.authActivity.create({ data: { ip, type: "REGISTER" } });
    return { success: true, data: { userId: newUser.id }, message: "Registro exitoso." };
  } catch (error: any) {
    return { success: false, error: error.message || "Error al crear la cuenta." };
  }
}

export async function loginUser(data: any): Promise<ActionResult> {
  let redirectPath: string;
  
  try {
    const user = await prisma.user.findFirst({
      where: { OR: [{ email: data.userOrEmail }, { username: data.userOrEmail }] },
    });

    if (!user || !user.isActive) {
      return { success: false, error: "Email/usuario o contraseña incorrectos" };
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      return { success: false, error: "Email/usuario o contraseña incorrectos" };
    }

    const sessionData: SessionPayload = { id: user.id, role: user.role, name: user.firstName };
    const encryptedSession = await encrypt(sessionData);

    // 🛡️ Uso de configuración centralizada
    (await cookies()).set(SESSION_COOKIE_OPTIONS.name, encryptedSession, {
      ...SESSION_COOKIE_OPTIONS.options,
      maxAge: SESSION_COOKIE_OPTIONS.maxAge,
    });

    redirectPath = user.role === Role.ADMIN ? "/admin/usuarios" : 
                   user.role === Role.LAWYER ? `/abogado/${user.id}` : 
                   `/cliente/${user.id}/dashboard`;

  } catch (error: any) {
    if (error.digest?.includes("NEXT_REDIRECT")) throw error;
    return { success: false, error: "Error al iniciar sesión." };
  }
  
  redirect(redirectPath);
}

export async function logout() {
  const cookieStore = await cookies();
  
  // 🛡️ Borrado consistente usando maxAge: 0 y el mismo path
  cookieStore.set(SESSION_COOKIE_OPTIONS.name, "", {
    ...SESSION_COOKIE_OPTIONS.options,
    maxAge: 0,
  });
  
  redirect("/login");
}