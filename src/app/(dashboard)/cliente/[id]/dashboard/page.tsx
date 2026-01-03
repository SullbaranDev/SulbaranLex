import prisma from "@/src/lib/prisma";
import { notFound } from "next/navigation";
import { ClientDashboard } from "@/src/components/layout/Dashboards/DashboardCliente/ClientDashboard";
// 1. Importamos el validador de tipos de Prisma
import { Prisma } from "@prisma/client";

// 2. Definimos exactamente qué queremos incluir para que TS lo reconozca
const usuarioConCasos = Prisma.validator<Prisma.UserDefaultArgs>()({
  include: {
    perfilCliente: {
      include: {
        casos: {
          include: {
            documentos: true,
            abogado: { select: { firstName: true, lastName: true } }
          }
        }
      }
    }
  }
});

// 3. Creamos el tipo basado en esa consulta
type UsuarioConCasos = Prisma.UserGetPayload<typeof usuarioConCasos>;

export default async function ClienteDashboardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // 4. Usamos el tipo en la consulta
  const usuario = await prisma.user.findUnique({
    where: { id },
    include: usuarioConCasos.include, // Usamos la misma estructura de include definida arriba
  }) as UsuarioConCasos | null; // Forzamos el tipo aquí

  if (!usuario || !usuario.perfilCliente) {
    return notFound();
  }

  // Ahora 'usuario.perfilCliente' ya no dará error de tipado
  const casosFormateados = usuario.perfilCliente.casos.map(caso => ({
    id: caso.id,
    title: caso.titulo,
    lawyer: caso.abogado 
    ? `${caso.abogado.firstName} ${caso.abogado.lastName}` 
    : "No asignado",
    status: caso.estado,
    createdAt: new Date(caso.createdAt).toLocaleDateString(),
    description: caso.descripcion,
    lawyerNotes: caso.notas,
    hasUpdate: caso.tieneNovedades,
    documents: caso.documentos.map(doc => ({
      id: doc.id,
      name: doc.nombre,
      url: doc.url
    }))
  }));

  return (
    <div className="min-h-screen bg-gray-50 p-8">
       <h1 className="text-3xl font-bold">Bienvenido, {usuario.firstName}</h1>
       <ClientDashboard data={casosFormateados} />
    </div>
  );
}