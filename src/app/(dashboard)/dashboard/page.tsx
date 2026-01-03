import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");

  // Si no hay sesión, al login
  if (!session) redirect("/login");

  const { id, role } = JSON.parse(session.value);

  // Redirección por Rol e ID (Estructura definitiva)
  if (role === "ADMIN") redirect("/admin");
  if (role === "LAWYER") redirect(`/abogado/${id}`);
  if (role === "CLIENT") redirect(`/cliente/${id}`);

  // Fallback por si acaso
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-gray-500 text-sm font-medium">Casos Activos</h3>
        <p className="text-3xl font-bold mt-2 text-blue-600">0</p>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-gray-500 text-sm font-medium">Notificaciones</h3>
        <p className="text-3xl font-bold mt-2 text-orange-500">0</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-gray-500 text-sm font-medium">Citas Pendientes</h3>
        <p className="text-3xl font-bold mt-2 text-green-600">0</p>
      </div>

      <div className="md:col-span-3 bg-blue-50 border border-blue-100 p-8 rounded-2xl text-center">
        <h2 className="text-xl font-semibold text-blue-900">¡Bienvenido a tu portal legal!</h2>
        <p className="text-blue-700 mt-2">Redirigiendo a tu espacio personal...</p>
      </div>
    </div>
  );
}