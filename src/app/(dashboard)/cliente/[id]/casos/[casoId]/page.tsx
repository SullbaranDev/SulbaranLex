import prisma from "@/src/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function DetalleCasoPage({
  params,
}: {
  params: Promise<{ id: string; casoId: string }>;
}) {
  const { id, casoId } = await params;

  const caso = await prisma.caso.findUnique({
    where: { id: casoId },
    include: { documentos: true },
  });

  // Si el caso no existe, mostramos la página 404 de Next.js
  if (!caso) {
    return notFound();
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link
        href={`/cliente/${id}/dashboard`}
        className="text-blue-600 hover:underline"
      >
        ← Volver a mis casos
      </Link>

      <div className="mt-6 p-6 bg-white shadow rounded-xl border">
        <h1 className="text-3xl font-bold mb-2">
          {caso.titulo} | <span className="text-gray-500 font-normal">{caso.categoria}</span>
        </h1>
        <p className="text-gray-600 mb-6">
          {caso.descripcion || "Sin descripción."}
        </p>

        <h2 className="text-xl font-semibold mb-4 border-b pb-2">
          Documentos Adjuntos
        </h2>
        
        <div className="space-y-4">
          {caso.documentos.length === 0 ? (
            <p className="text-gray-400 italic">
              No hay documentos en este caso.
            </p>
          ) : (
            caso.documentos.map((doc) => {
              return (
                <div
                  key={doc.id}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-100"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-800">{doc.nombre}</span>
                  </div>
                  
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-sm uppercase px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    Ver Documento
                  </a>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}