"use client";
import React, { useCallback, use, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useRouter } from 'next/navigation';
import { useUI } from "@/src/hooks/useUI";
import { saveDocumentUrl, getDocumentsByCasoId, deleteDocument } from "@/src/actions/documentos";
import { HiOutlineCloudUpload, HiOutlineDocumentText, HiCheckCircle, HiOutlineTrash } from "react-icons/hi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface AdjuntosProps {
  params: Promise<{ id: string; casoId: string }>;
}

interface FileStatus {
  nombre: string;
  status: 'loading' | 'success' | 'error';
}

export default function AdjuntosPage({ params }: AdjuntosProps) {
  const queryClient = useQueryClient();
  const { id, casoId } = use(params);
  const router = useRouter();
  const { addToast } = useUI();
  const [filesQueue, setFilesQueue] = useState<FileStatus[]>([]);

  // 1. Cargar historial
  const { data: documentos = [] } = useQuery({
    queryKey: ["documentos", casoId],
    queryFn: async () => {
      const res = await getDocumentsByCasoId(casoId);
      return res.data || [];
    },
  });

  // Lista visual unificada: Evitamos duplicados visuales
  const listaVisual = [
    ...filesQueue.filter(f => f.status === 'loading'),
    ...documentos.map(doc => ({ id: doc.id, nombre: doc.nombre, status: 'existente' as const }))
  ];

  const deleteMutation = useMutation({
    mutationFn: (docId: string) => deleteDocument(docId, casoId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documentos", casoId] });
      addToast({ id: 'del', type: 'success', message: 'Archivo eliminado' });
    }
  });

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    for (const file of acceptedFiles) {
      // 1. Añadir a la cola de subida
      setFilesQueue(prev => [{ nombre: file.name, status: 'loading' }, ...prev]);

      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'SulbaranLex'); // Asegúrate de que este preset sea "Unsigned" en Cloudinary

      try {
        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
          { method: 'POST', body: formData }
        );

        const data = await response.json();

        if (response.ok && data.secure_url) {
          // 🛡️ CAMBIO CLAVE: Enviamos el publicId que Cloudinary nos acaba de dar
          await saveDocumentUrl({
            nombre: file.name,
            url: data.secure_url,
            publicId: data.public_id, // <--- Esto es lo que guardamos para el borrado seguro
            casoId: casoId
          });

          // Refrescar lista de la DB
          await queryClient.invalidateQueries({ queryKey: ["documentos", casoId] });

          // Limpiar este archivo de la cola local ya que ahora vendrá de la DB
          setFilesQueue(prev => prev.filter(f => f.nombre !== file.name));
          
          addToast({ id: `success-${file.name}`, type: 'success', message: `${file.name} listo.` });
        } else {
          throw new Error(data.error?.message || "Error en Cloudinary");
        }
      } catch (error) {
        setFilesQueue(prev =>
          prev.map(f => f.nombre === file.name ? { ...f, status: 'error' } : f)
        );
        addToast({ id: `error-${file.name}`, type: 'error', message: `No se pudo subir ${file.name}` });
      }
    }
  }, [casoId, addToast, queryClient]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 
      'application/pdf': ['.pdf'], 
      'image/*': ['.jpeg', '.png', '.jpg'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    multiple: true,
  });

  return (
    <div className="max-w-2xl mx-auto p-10">
      <header className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Adjuntar Documentación</h1>
        <p className="text-gray-500 text-sm italic">Sube pruebas, contratos o identificaciones</p>
      </header>

      <div
        {...getRootProps()}
        className={`border-4 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all
          ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300 bg-white'}`}
      >
        <input {...getInputProps()} />
        <HiOutlineCloudUpload className={`w-16 h-16 mx-auto mb-4 ${isDragActive ? 'text-blue-500' : 'text-gray-400'}`} />
        <p className="text-gray-700 font-medium">Arrastra o haz clic para subir archivos</p>
      </div>

      <div className="mt-8 space-y-3">
        {listaVisual.map((file, idx) => (
          <div 
            key={'id' in file ? file.id : idx} 
            className="flex items-center justify-between p-4 bg-white border rounded-2xl shadow-sm"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <HiOutlineDocumentText className="w-6 h-6 text-blue-500 shrink-0" />
              <span className="text-sm font-medium text-gray-600 truncate">{file.nombre}</span>
            </div>
            
            <div className="flex items-center gap-2">
              {file.status === 'loading' ? (
                <AiOutlineLoading3Quarters className="w-5 h-5 text-blue-500 animate-spin" />
              ) : file.status === 'error' ? (
                <span className="text-xs text-red-500">Error</span>
              ) : (
                <>
                  <HiCheckCircle className="w-5 h-5 text-green-500" />
                  {'id' in file && (
                    <button
                      onClick={() => deleteMutation.mutate(file.id as string)}
                      disabled={deleteMutation.isPending}
                      className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <HiOutlineTrash className="w-5 h-5" />
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => router.push(`/cliente/${id}/dashboard`)}
        className="w-full mt-10 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-all shadow-lg"
      >
        Finalizar Expediente
      </button>
    </div>
  );
}