"use client";
import React, { useState, useCallback } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDropzone } from "react-dropzone";
import {
  HiOutlineCloudUpload,
  HiCheckCircle,
  HiOutlineTrash,
} from "react-icons/hi";
import { IoIosCloudUpload } from "react-icons/io";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useQueryClient } from "@tanstack/react-query";

import { InputBase } from "../../ui/Inputs/InputBase";
import { TextArea } from "../../ui/Inputs/TextArea/TextArea";
import { SelectBase } from "../../ui/Selects/SelectBase/SelectBase";
import { AsyncButton } from "../../ui/Buttons/AsyncButton";
import { createCaso } from "@/src/actions/casos";
import { saveDocumentUrl, deleteDocument } from "@/src/actions/documentos";
import { useUI } from "@/src/hooks/useUI";
import { casoSchema, CasoFormData } from "@/src/lib/schemas/caso";
import { AreaDerecho } from "@prisma/client";

// 1. INTERFAZ FUERA DEL COMPONENTE PARA EVITAR EL ERROR 'NEVER'
interface FileItem {
  nombre: string;
  status: "loading" | "success" | "error";
  dbId?: string;
}

export function NewCaseForm() {
  const { addToast, closeModal } = useUI();
  const queryClient = useQueryClient();
  const [step, setStep] = useState<1 | 2>(1);
  const [createdCasoId, setCreatedCasoId] = useState<string | null>(null);

  // 2. ESTADO TIPADO CORRECTAMENTE
  const [filesQueue, setFilesQueue] = useState<FileItem[]>([]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CasoFormData>({
    resolver: zodResolver(casoSchema),
    defaultValues: { titulo: "", categoria: "" as any, descripcion: "" },
  });

  const AreasDerecho = Object.values(AreaDerecho).map((valor) => ({
    value: valor,
    label: valor.charAt(0) + valor.slice(1).toLowerCase(),
  }));

  const onSubmit = async (data: CasoFormData) => {
    const result = await createCaso(data);
    if (result.success && result.data?.id) {
      setCreatedCasoId(result.data.id);
      setStep(2);
      addToast({
        id: "c-ok",
        type: "success",
        message: "Caso registrado. Ahora sube tus documentos.",
      });
    } else {
      addToast({
        id: "c-err",
        type: "error",
        message: "Error al crear el expediente",
      });
    }
  };

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      if (!createdCasoId) return;

      for (const file of acceptedFiles) {
        // Añadir a la cola localmente primero
        setFilesQueue((prev) => [
          { nombre: file.name, status: "loading" },
          ...prev,
        ]);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "SulbaranLex");

        try {
          const response = await fetch(
            `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/auto/upload`,
            { method: "POST", body: formData }
          );
          const cloudData = await response.json();

          if (response.ok && cloudData.secure_url) {
            // Guardar en Base de Datos
            const savedDoc = await saveDocumentUrl({
              nombre: file.name,
              url: cloudData.secure_url,
              publicId: cloudData.public_id,
              casoId: createdCasoId,
            });

            // Extraer ID de forma segura para TypeScript
            const documentId = (savedDoc as any).success ? (savedDoc as any).data?.id : undefined;

            setFilesQueue((prev) =>
              prev.map((f) =>
                f.nombre === file.name
                  ? { ...f, status: "success" as const, dbId: documentId }
                  : f
              )
            );
          }
        } catch (error) {
          setFilesQueue((prev) =>
            prev.map((f) =>
              f.nombre === file.name ? { ...f, status: "error" as const } : f
            )
          );
        }
      }
      queryClient.invalidateQueries({
        queryKey: ["documentos", createdCasoId],
      });
    },
    [createdCasoId, queryClient]
  );

  const handleRemoveFile = async (nombre: string, dbId?: string) => {
    if (!dbId || !createdCasoId) return;

    try {
      await deleteDocument(dbId, createdCasoId);
      setFilesQueue((prev) => prev.filter((f) => f.nombre !== nombre));
      addToast({
        id: "del-ok",
        type: "success",
        message: "Archivo eliminado correctamente",
      });
      queryClient.invalidateQueries({
        queryKey: ["documentos", createdCasoId],
      });
    } catch (error) {
      addToast({
        id: "del-err",
        type: "error",
        message: "No se pudo eliminar el archivo",
      });
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  // PASO 2: ADJUNTOS
  if (step === 2) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
        <div
          {...getRootProps()}
          className={`cursor-pointer border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
            isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-gray-50"
          }`}
        >
          <input {...getInputProps()} />
          <HiOutlineCloudUpload className="w-12 h-12 mx-auto text-gray-400 mb-2 " />
          <p className="text-sm font-medium text-black">
            Arrastra tus archivos aquí o haz clic
          </p>
        </div>

        <div className="max-h-52 overflow-y-auto space-y-2 pr-1">
          {filesQueue.map((file, i) => (
            <div
              key={`${file.nombre}-${i}`}
              className="flex items-center justify-between p-3 bg-white border rounded-lg text-sm shadow-sm"
            >
              <div className="flex items-center gap-2 truncate">
                {file.status === "loading" ? (
                  <AiOutlineLoading3Quarters className="animate-spin text-blue-500 shrink-0" />
                ) : file.status === "success" ? (
                  <HiCheckCircle className="text-green-500 w-5 h-5 shrink-0" />
                ) : (
                  <span className="text-red-500 text-xs font-bold">!</span>
                )}
                <span className="truncate font-medium text-gray-700">
                  {file.nombre}
                </span>
              </div>

              {file.status === "success" && (
                <button
                  type="button"
                  onClick={() => handleRemoveFile(file.nombre, file.dbId)}
                  className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all"
                >
                  <HiOutlineTrash size={18} />
                </button>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            closeModal("add-case");
            window.location.reload();
          }}
          className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all shadow-lg"
        >
          Finalizar y Cerrar
        </button>
      </div>
    );
  }

  // PASO 1: FORMULARIO
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Controller
        name="titulo"
        control={control}
        render={({ field }) => (
          <InputBase
            className="bg-white text-black"
            {...field}
            label="Asunto"
            error={errors.titulo?.message}
          />
        )}
      />
      <div className="grid grid-cols-2 gap-4">
        <Controller
          name="categoria"
          control={control}
          render={({ field }) => (
            <SelectBase
              {...field}
              label="Área Legal"
              options={AreasDerecho}
              error={errors.categoria?.message}
            />
          )}
        />
      </div>
      <Controller
        name="descripcion"
        control={control}
        render={({ field }) => (
          <TextArea
            className="bg-white text-black"
            {...field}
            label="Detalles"
            error={errors.descripcion?.message}
            rows={3}
          />
        )}
      />
      <div className="pt-4 border-t flex justify-end">
        <AsyncButton
          icon={<IoIosCloudUpload />}
          idleText="Crear y Continuar"
          onAction={handleSubmit(onSubmit)}
        />
      </div>
    </form>
  );
}