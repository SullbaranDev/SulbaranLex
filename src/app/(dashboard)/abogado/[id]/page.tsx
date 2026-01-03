import prisma from "@/src/lib/prisma";
import { AreaDerecho, EstadoCaso } from "@prisma/client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonAceptarCaso } from "@/src/components/ui/Buttons/ButtonAceptarCaso/ButtonAceptarCaso";

export default async function DashboardAbogadoDinamico({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: abogadoId } = await params;

  // 1. Datos del abogado
  const perfilAbogado = await prisma.user.findUnique({
    where: { id: abogadoId },
    select: { especialidad: true, lastName: true, firstName: true },
  });

  if (!perfilAbogado || !perfilAbogado.especialidad) return notFound();

  const especialidad = perfilAbogado.especialidad as AreaDerecho;

  // 2. Filtrado de casos
  const casos = await prisma.caso.findMany({
    where: {
      categoria: especialidad,
      OR: [{ estado: EstadoCaso.PENDIENTE }, { abogadoId: abogadoId }],
    },
    include: { cliente: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Bandeja de Entrada: Área {especialidad}
        </h1>
        <p className="text-gray-500">
          Bienvenido, Dr. {perfilAbogado.lastName}, {perfilAbogado.firstName}
        </p>
      </header>

      <div className="grid gap-6">
        {casos.length === 0 ? (
          <div className="p-10 text-center border-2 border-dashed rounded-2xl text-gray-400">
            No hay casos pendientes en el área de {especialidad}.
          </div>
        ) : (
          casos.map((caso) => (
            <div
              key={caso.id}
              className="bg-white border rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between gap-6"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-md ${
                      caso.estado === EstadoCaso.PENDIENTE
                        ? "bg-orange-100 text-orange-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {caso.estado}
                  </span>
                  <span className="text-gray-400 text-xs">
                    {new Date(caso.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-gray-800">
                  {caso.titulo}
                </h2>
                <p className="text-gray-600 text-sm mt-1">{caso.descripcion}</p>
                <p className="text-sm mt-4 font-medium text-blue-600">
                  Cliente: {caso.cliente.nombreCompleto}
                </p>
              </div>

              <div className="flex flex-col gap-3 min-w-75">
                {caso.estado === EstadoCaso.PENDIENTE ? (
                  // 🛡️ Sustituimos el <form> nativo por nuestro componente cliente blindado
                  <ButtonAceptarCaso casoId={caso.id} />
                ) : (
                  <div className="flex flex-col h-full justify-center items-end">
                    <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg font-bold mb-2">
                      ✓ En Gestión
                    </div>
                    <Link
                      href={`/abogado/${abogadoId}/casos/${caso.id}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      Ver expediente completo →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
