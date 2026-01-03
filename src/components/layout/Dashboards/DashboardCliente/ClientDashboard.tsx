"use client";
import React, { useState } from "react";
import { DataTableCliente } from "../DataTables/DataTableCliente/DataTableCliente";
import { Modal } from "../../../ui/Modal/Modal";
import { Button } from "../../../ui/Buttons/Button";
import { NewCaseForm } from "../../../forms/NewCaseForm/NewCaseForm";
import { markCaseAsRead } from "@/src/actions/casos"; // Asegúrate de que esta acción exista
import { useUI } from "../../../../hooks/useUI";
import { 
  IoNotificationsCircle, 
  IoDocumentAttach, 
  IoInformationCircle,
  IoChatbubbleEllipsesOutline,
  IoLayersOutline,
  IoDownloadOutline
} from "react-icons/io5";

interface ClientDashboardProps {
  data: any[];
}

export function ClientDashboard({ data }: ClientDashboardProps) {
  const { openModal, closeModal } = useUI();
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [isMarking, setIsMarking] = useState(false);

  // Filtrar casos que tienen novedades para la sección de alertas
  const updatedCases = data.filter((c) => c.hasUpdate);

  // Función para llamar a la Server Action y limpiar la novedad
  const handleMarkAsRead = async (id: string) => {
    try {
      setIsMarking(true);
      const res = await markCaseAsRead(id);
      if (res.success) {
        closeModal("modal-details");
        // Nota: revalidatePath en la acción hará que 'data' se actualice automáticamente
      }
    } catch (error) {
      console.error("Error al marcar como leído:", error);
    } finally {
      setIsMarking(false);
    }
  };

  const handleOpenDocs = (caseData: any) => {
    setSelectedCase(caseData);
    openModal("modal-docs");
  };

  const handleOpenDetails = (caseData: any) => {
    setSelectedCase(caseData);
    openModal("modal-details");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">

      {/* 🔔 SECCIÓN DE NOVEDADES (Solo se ve si hay hasUpdate: true) */}
      {updatedCases.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <IoNotificationsCircle size={28} className="text-blue-600 animate-pulse" /> 
              Novedades en tus procesos
            </h2>
            <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
              {updatedCases.length} pendientes
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {updatedCases.map((c) => (
              <div 
                key={c.id} 
                className="group relative bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden"
                onClick={() => handleOpenDetails(c)}
              >
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>

                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500">
                    Actualización Reciente
                  </span>
                  <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
                    {c.lastUpdateType === 'nota' ? <IoChatbubbleEllipsesOutline size={18}/> : <IoLayersOutline size={18}/>}
                  </div>
                </div>

                <h3 className="text-sm font-bold text-gray-900 truncate pr-4">
                  {c.title}
                </h3>

                <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                  {c.lastUpdateMessage || "Hay cambios en el estado o notas de tu expediente."}
                </p>

                <div className="mt-4 flex items-center justify-between">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                      <span className="text-[11px] font-medium text-gray-600">{c.status}</span>
                   </div>
                   <span className="text-blue-600 text-xs font-bold group-hover:translate-x-1 transition-transform">
                     Revisar →
                   </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      
      {/* 📁 TABLA PRINCIPAL DE CASOS */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <DataTableCliente 
          data={data} 
          onViewDetails={handleOpenDetails} 
          onManageDocs={handleOpenDocs}
        />
      </div>

      {/* 📄 MODAL: GESTIÓN DE DOCUMENTOS */}
      <Modal id="modal-docs" className="max-w-2xl">
        <Modal.Header>
          <div className="flex items-center gap-2">
            <IoDocumentAttach className="text-blue-600" />
            <span>Documentación: {selectedCase?.title}</span>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className="space-y-4">
            <p className="text-sm text-gray-500">Archivos adjuntos a tu expediente.</p>
            <div className="grid grid-cols-1 gap-3">
              {selectedCase?.documents?.length > 0 ? (
                selectedCase.documents.map((doc: any) => (
                  <div key={doc.id} className="flex items-center justify-between p-3 border rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                        <IoDocumentAttach size={20} />
                      </div>
                      <span className="text-sm font-medium text-gray-700 truncate max-w-50">
                        {doc.name}
                      </span>
                    </div>
                    <a 
                      href={doc.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 text-gray-500 hover:text-blue-600 transition-colors"
                    >
                      <IoDownloadOutline size={22} />
                    </a>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed">
                  <p className="text-sm text-gray-400">No hay documentos cargados aún.</p>
                </div>
              )}
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => closeModal("modal-docs")}>
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>

      {/* 🔍 MODAL: DETALLES Y NOTAS (Aquí está la lógica del botón de revisado) */}
      <Modal id="modal-details">
        <Modal.Header>
          <div className="flex items-center gap-2">
            <IoInformationCircle className="text-blue-600" />
            <span>Información del Expediente</span>
          </div>
        </Modal.Header>
        <Modal.Body>
          <div className="space-y-6">
            <section>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Descripción del cliente</label>
              <p className="mt-1 text-sm text-gray-700 leading-relaxed">
                {selectedCase?.description || "Sin descripción."}
              </p>
            </section>

            <section className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <label className="text-xs font-bold text-blue-600 uppercase tracking-wider">Notas del Abogado</label>
              <div className="mt-2 text-sm text-blue-900 italic leading-relaxed font-medium">
                {selectedCase?.lawyerNotes ? `"${selectedCase.lawyerNotes}"` : "Sin notas aún."}
              </div>
            </section>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <div className="flex flex-col w-full gap-2">
            {selectedCase?.hasUpdate ? (
              <Button 
                variant="primary" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => handleMarkAsRead(selectedCase.id)}
                disabled={isMarking}
              >
                {isMarking ? "Actualizando..." : "Marcar como Revisado"}
              </Button>
            ) : (
              <Button className="w-full" onClick={() => closeModal("modal-details")}>
                Entendido
              </Button>
            )}
          </div>
        </Modal.Footer>
      </Modal>

      {/* 🆕 MODAL: NUEVO CASO */}
      <Modal id="add-case" className="max-w-xl">
        <Modal.Header>Abrir Nuevo Expediente</Modal.Header>
        <Modal.Body>
          <NewCaseForm />
        </Modal.Body>
      </Modal>

    </div>
  );
}