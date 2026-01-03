"use client";

import { asignarCasoAction } from "@/src/actions/casos";
import { useState } from "react";

export function ButtonAceptarCaso({ casoId }: { casoId: string }) {
  const [loading, setLoading] = useState(false);

  async function handleAction(formData: FormData) {
    setLoading(true);
    try {
      const result = await asignarCasoAction(formData);
      if (!result.success) {
        alert(result.error); // O usa un toast aquí
      }
    } catch (err) {
      alert("Error de conexión");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form action={handleAction} className="flex flex-col gap-2">
      <input type="hidden" name="casoId" value={casoId} />
      <textarea
        name="nota"
        placeholder="Escribe un mensaje de aceptación..."
        className="w-full p-3 text-sm border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none h-24"
        required
        disabled={loading}
      />
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-3 text-white rounded-xl font-bold transition-colors ${
          loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "Procesando..." : "Aceptar y Abrir Caso"}
      </button>
    </form>
  );
}