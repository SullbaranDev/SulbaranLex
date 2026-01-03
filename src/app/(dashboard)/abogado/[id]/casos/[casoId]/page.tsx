import prisma from "@/src/lib/prisma";
import { notFound } from "next/navigation";
import { updateDocumentStatus } from "@/src/actions/documentos"; // La crearemos ahora

export default async function DetalleCasoAbogado({ params }: { params: Promise<{ id: string, casoId: string }> }) {
  const { id, casoId } = await params;

  const caso = await prisma.caso.findUnique({
    where: { id: casoId },
    include: { documentos: true, cliente: true }
  });

  if (!caso) return notFound();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Gestionar Caso: {caso.titulo}</h1>
      
      <div className="grid gap-4">
        {caso.documentos.map((doc) => (
          <div key={doc.id} className="p-4 bg-white border rounded-2xl flex justify-between items-center shadow-sm">
            <div>
              <p className="font-semibold">{doc.nombre}</p>
              <p className="text-xs text-gray-400">Estado actual: {doc.estado}</p>
            </div>
            
            <div className="flex gap-2">
              <a href={doc.url} target="_blank" className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">
                Ver
              </a>
              
              {/* Botones de acción rápida */}
              <form action={async () => {
                "use server";
                await prisma.documento.update({
                  where: { id: doc.id },
                  data: { estado: 'APROBADO' }
                });
                // Aquí podrías añadir revalidatePath
              }}>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700">
                  Aprobar
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}