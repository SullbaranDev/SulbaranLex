"use client";

import { logout } from "@/src/actions/auth";

export function LogoutButton() {
  return (
    <button 
      onClick={() => logout()}
      className="text-sm font-medium text-red-600 hover:text-red-800 transition-colors"
    >
      Cerrar Sesión
    </button>
  );
}