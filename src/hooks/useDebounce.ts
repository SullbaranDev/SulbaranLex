"use client"
// hooks/useDebounce.ts
import { useState, useEffect } from "react";

/**
 * useDebounce
 * -----------------
 * Hook para hacer debounce de un valor.
 * Retorna un valor que solo se actualiza después de que
 * el valor original deje de cambiar durante un tiempo determinado.
 *
 * @param value Valor a debouncing
 * @param delay Tiempo de espera en ms (default 300ms)
 * @returns valor debounced
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  // Estado para almacenar el valor debounced
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Crea un timeout para actualizar el valor debounced después del delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Limpia el timeout si el value cambia antes del delay
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
