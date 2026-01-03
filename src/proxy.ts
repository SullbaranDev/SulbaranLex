import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { decrypt, SESSION_COOKIE_OPTIONS } from '@/src/lib/session';
import { Role } from '@prisma/client';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const publicPaths = ['/login', '/register', '/'];
  const isPublicPath = publicPaths.includes(pathname);

  const token = request.cookies.get(SESSION_COOKIE_OPTIONS.name)?.value;
  const session = token ? await decrypt(token) : null;

  // --- ESCENARIO A: USUARIO NO AUTENTICADO ---
  if (!session) {
    if (isPublicPath) return NextResponse.next();
    
    const isPrivateRoute = 
      pathname.startsWith('/admin') || 
      pathname.startsWith('/abogado') || 
      pathname.startsWith('/cliente');

    if (isPrivateRoute) {
      const response = NextResponse.redirect(new URL('/login', request.url));
      
      // 🛡️ Borrado consistente en el middleware
      response.cookies.set(SESSION_COOKIE_OPTIONS.name, "", {
        ...SESSION_COOKIE_OPTIONS.options,
        maxAge: 0,
      });
      
      return response;
    }
    return NextResponse.next();
  }

  // --- ESCENARIO B: USUARIO AUTENTICADO ---
  const { id: userId, role } = session;
  const isAdmin = role === Role.ADMIN;
  const isLawyer = role === Role.LAWYER;
  const isClient = role === Role.CLIENT;

  if (isPublicPath && pathname !== '/') {
    let target = `/cliente/${userId}/dashboard`;
    if (isAdmin) target = '/admin/usuarios';
    if (isLawyer) target = `/abogado/${userId}`;
    return NextResponse.redirect(new URL(target, request.url));
  }

  const segments = pathname.split('/');
  const rootPath = segments[1]; 
  const idInUrl = segments[2];

  if (pathname.startsWith('/admin') && !isAdmin) {
    return NextResponse.redirect(new URL(`/cliente/${userId}/dashboard`, request.url));
  }

  if ((rootPath === 'cliente' || rootPath === 'abogado') && !isAdmin) {
    const isWrongPath = (rootPath === 'cliente' && !isClient) || 
                         (rootPath === 'abogado' && !isLawyer);
    const isWrongUser = idInUrl && idInUrl !== userId;

    if (isWrongPath || isWrongUser) {
      console.warn(`🚨 Acceso denegado: Usuario ${userId} intentó acceder a ${pathname}`);
      const fallback = isLawyer ? `/abogado/${userId}` : `/cliente/${userId}/dashboard`;
      return NextResponse.redirect(new URL(fallback, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};