import React from "react";
import { LogoutButton } from "@/src/components/ui/Buttons/LogoutButton/LogoutButton";
import { getAuthUser } from "@/src/lib/getAuthUser";
import { redirect } from "next/navigation";
import { SidebarLayout } from "@/src/components/layout/SideBars/SideBar/SideBarLayout";
import { AuthGuard } from "@/src/components/auth/AuthGuard";
import { SidebarItem } from "@/src/components/layout/SideBars/SideBar/SideBarItem";
import { DropdownSidebar as DropdownSidebarItem } from "@/src/components/ui/Dropdowns/DropDownSideBar/DropdownSidebar";


export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Obtenemos el usuario una sola vez para todo el layout
  const user = await getAuthUser();

  // Si por alguna razón llega aquí sin sesión, redirigimos al login
  if (!user) redirect("/login");

  const role = user.role;

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar Lateral */}
      <SidebarLayout/>
      {/* Contenido Principal */}
      <main className="flex-1 p-8">
        <header className="mb-8 flex justify-between items-center">
          <div>
             <h1 className="text-2xl font-bold text-gray-800">Panel de Control</h1>
             <p className="text-sm text-gray-500 uppercase tracking-wider">{role}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm border border-gray-200">
              <span className="text-gray-400">Bienvenido,</span> <b>{user.firstName}</b>
            </div>
          </div>
        </header>

        <section className="animate-in fade-in duration-700">
          {children}
        </section>
      </main>
    </div>
  );
}