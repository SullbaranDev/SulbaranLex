"use client";
import { useState, useEffect } from "react";
import { useDebounce } from "./useDebounce";
import { useUI } from "./useUI";

export interface UseDebouncedFetchOptions extends RequestInit {
  delay?: number; // tiempo de debounce en ms
  skip?: boolean; // evita fetch inicial
  headers?: Record<string, string>;
  successMessage?: string;
  errorMessage?: string;
}

export interface UseDebouncedFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  query: string;
  setQuery: (q: string) => void;
  refetch: () => void;
}

export function useDebouncedFetch<T = any>(
  baseUrl: string,
  options?: UseDebouncedFetchOptions
): UseDebouncedFetchResult<T> {
  const { showLoader, hideLoader, addToast } = useUI();
  const [query, setQuery] = useState<string>("");
  const debouncedQuery = useDebounce(query, options?.delay ?? 300);

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async (q?: string) => {
    const finalQuery = q ?? debouncedQuery;
    if (!finalQuery) return;

    setLoading(true);
    setError(null);
    showLoader();

    try {
      const response = await fetch(`${baseUrl}?q=${finalQuery}`, {
        ...options,
        headers: { "Content-Type": "application/json", ...options?.headers },
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || response.statusText);
      }

      const json = await response.json();
      setData(json);

      if (options?.successMessage) {
        addToast({
          id: crypto.randomUUID(),
          type: "success",
          message: options.successMessage,
        });
      }
    } catch (err: any) {
      setError(err.message || "Error desconocido");
      addToast({
        id: crypto.randomUUID(),
        type: "error",
        message: options?.errorMessage || err.message,
      });
    } finally {
      setLoading(false);
      hideLoader();
    }
  };

  useEffect(() => {
    if (!options?.skip) {
      fetchData();
    }
  }, [debouncedQuery]);

  return { data, loading, error, query, setQuery, refetch: fetchData };
}