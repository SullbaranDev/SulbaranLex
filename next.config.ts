import type { NextConfig } from "next";

const nextConfig = {
  // Asegúrate de que no haya nada bloqueando el middleware/proxy
  experimental: {
    // Si usas el nuevo motor, esto ayuda a refrescar los archivos de borde
    turbo: {
      // Opciones de turbo si las usas
    },
  },
};

export default nextConfig;