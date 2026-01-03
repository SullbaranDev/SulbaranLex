// app/(dashboard)/cliente/[id]/nuevo/page.tsx
import { NewCaseForm } from "@/src/components/forms/NewCaseForm/NewCaseForm";
import { HiOutlineScale } from "react-icons/hi";

// IMPORTANTE: Debe ser "export default function"
export default function NuevoCasoPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <div className="flex flex-col items-center mb-8">
        <div className="p-3 bg-blue-100 rounded-full mb-4">
          <HiOutlineScale className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Nueva Solicitud Jurídica</h1>
        <p className="text-gray-500 max-w-md text-center mt-2">
          Describe tu situación legal para asignarte al mejor especialista.
        </p>
      </div>

      {/* Aquí renderizamos tu formulario */}
      <NewCaseForm />
    </div>
  );
}