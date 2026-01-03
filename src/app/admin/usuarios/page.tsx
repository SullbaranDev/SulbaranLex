import prisma from "@/src/lib/prisma";
import { AreaDerecho } from "@prisma/client";
import { ascenderAAbogado } from "@/src/actions/admin";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminUsuariosPage() {
    const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session");

if (!sessionCookie) redirect("/login");

  const session = JSON.parse(sessionCookie.value);

  // 2. VALIDACIÓN CRUCIAL: ¿Es realmente un ADMIN?
  // Buscamos en la BD para asegurar que el rol no ha sido manipulado
  const user = await prisma.user.findUnique({
    where: { id: session.id },
    select: { role: true }
  });

  if (!user || user.role !== "ADMIN") {
    // Si no es admin, lo mandamos fuera
    redirect("/dashboard"); 
  }



  // Solo traemos usuarios que NO son administradores
  const usuarios = await prisma.user.findMany({
    where: { role: "CLIENT" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 max-w-6xl mx-auto">
        <h1>Bienvenido Panel de Admin</h1>
      <h1 className="text-3xl font-bold mb-2">Gestión de Personal</h1>
      <p className="text-gray-500 mb-8">Convierte clientes registrados en abogados especializados.</p>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 text-sm font-semibold text-gray-600">Nombre / Email</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Fecha Registro</th>
              <th className="p-4 text-sm font-semibold text-gray-600">Asignar Área y Promover</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {usuarios.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/50">
                <td className="p-4">
                  <div className="font-bold">{user.firstName} {user.lastName}</div>
                  <div className="text-sm text-gray-500">{user.email}</div>
                </td>
                <td className="p-4 text-sm text-gray-400">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <form action={async (formData: FormData) => {
                    "use server";
                    const area = formData.get("area") as AreaDerecho;
                    await ascenderAAbogado(user.id, area);
                  }} className="flex gap-2">
                    <select 
                      name="area" 
                      className="text-sm border rounded-lg p-2 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Seleccionar área...</option>
                      {Object.values(AreaDerecho).map((area) => (
                        <option key={area} value={area}>{area}</option>
                      ))}
                    </select>
                    <button 
                      type="submit"
                      className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
                    >
                      Hacer Abogado
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {usuarios.length === 0 && (
          <div className="p-10 text-center text-gray-400">No hay clientes pendientes de promoción.</div>
        )}
      </div>
    </div>
  );
}