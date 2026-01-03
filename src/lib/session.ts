import { SignJWT, jwtVerify, JWTPayload } from "jose";
import { Role } from "@prisma/client";

// 🛡️ SEGURIDAD NIVEL SENIOR: Si no hay secreto, el servidor no arranca.
// Esto evita que por error uses la clave "por defecto" en producción.
const secret = process.env.SESSION_SECRET;

if (!secret) {
  throw new Error("❌ CRÍTICO: La variable SESSION_SECRET no está definida en el .env");
}

const key = new TextEncoder().encode(secret);

export type UserRole = Role; 

export interface SessionPayload extends JWTPayload {
  id: string;
  role: UserRole;
  name: string;
}

export async function encrypt(payload: SessionPayload): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(key);
}

export async function decrypt(input: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(input, key, { algorithms: ["HS256"] });
    return payload as SessionPayload;
  } catch (error) {
    // Si la firma es inválida o el token expiró, jose lanza error y aquí retornamos null
    return null;
  }
}

export const SESSION_COOKIE_OPTIONS = {
  name: 'session',
  options: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/', // 🛡️ Esto es lo más importante para evitar el bucle
  },
  maxAge: 60 * 60 * 24, // 24 horas
};