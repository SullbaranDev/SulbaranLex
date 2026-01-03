// src/components/auth/AuthGuard.tsx
import { getAuthUser } from "@/src/lib/getAuthUser";
import { UserRole } from "../../lib/session";
import { ReactNode } from "react";

interface AuthGuardProps {
  children: ReactNode;
  allowedRoles?: UserRole[]; // Si no se pasa nada, solo verifica que esté logueado
  fallback?: ReactNode;      // Lo que se muestra si NO tiene permiso (opcional)
}

export async function AuthGuard({ children, allowedRoles, fallback = null }: AuthGuardProps) {
  const user = await getAuthUser();

  // 1. Si no hay usuario, no mostramos nada (o el fallback)
  if (!user) return <>{fallback}</>;

  // 2. Si hay roles definidos, verificamos que el usuario tenga uno de ellos
  if (allowedRoles && !allowedRoles.includes(user.role as UserRole)) {
    return <>{fallback}</>;
  }

  // 3. Si todo está ok, renderizamos el contenido protegido
  return <>{children}</>;
}