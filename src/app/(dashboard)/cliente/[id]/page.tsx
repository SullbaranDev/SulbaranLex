import prisma from "@/src/lib/prisma";
import { notFound, redirect } from "next/navigation";
import { cookies } from "next/headers";

// Es vital usar 'export default'
export default async function ClienteSpecificPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  // En Next.js 15, params es una Promise
  const { id } = await params;

  // 1. Validar sesión
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session");

  if (!sessionCookie) redirect("/login");

  const session = JSON.parse(sessionCookie.value);

  // 2. Seguridad: Si no es admin y el ID no coincide, fuera
  if (session.role !== "ADMIN" && session.id !== id) {
    redirect("/dashboard");
  }

  // 3. Buscar datos en DB
  const cliente = await prisma.cliente.findUnique({
    where: { userId: id },
    include: {
      casos: true,
    }
  });

  if (!cliente) return notFound();

  return (
    <div className="p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Panel de {cliente.nombreCompleto}</h1>
        <p className="text-gray-500">Gestiona tus casos legales y documentos</p>
      </header>
      
      <div className="grid gap-6">
        <h2 className="text-xl font-semibold">Mis Casos</h2>
        {cliente.casos.length === 0 ? (
          <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl text-blue-800">
            Todavía no tienes casos asignados. Contacta con tu abogado si crees que es un error.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cliente.casos.map(caso => (
              <div key={caso.id} className="p-5 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                    caso.estado === 'ABIERTO' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {caso.estado}
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-2">{caso.titulo}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{caso.descripcion}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}