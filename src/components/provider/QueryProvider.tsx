"use client"; // Muy importante: TanStack Query es un estado de cliente

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  // Creamos el QueryClient dentro de un estado para que no se reinicie
  // si el componente se vuelve a renderizar.
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        // Configuraciones recomendadas para producción:
        staleTime: 1000 * 60 * 5, // Los datos se consideran "frescos" por 5 min
        refetchOnWindowFocus: false, // No recarga cada vez que cambias de pestaña
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* Las devtools te ayudarán a ver la caché en desarrollo, 
          no se incluyen en el build final de Vercel */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}