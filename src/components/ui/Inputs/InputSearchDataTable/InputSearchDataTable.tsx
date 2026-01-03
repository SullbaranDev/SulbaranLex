"use client";
import { useEffect, useState, type KeyboardEvent } from "react";
import clsx from "clsx";
import { IoIosSearch } from "react-icons/io";
import { useDebouncedFetch } from "../../../../hooks/useDebouncedFetch";
import { useUI } from "../../../../hooks/useUI";

export interface InputSearchDataTableProps {
  placeholder?: string;
  defaultValue?: string;
  fetchUrl?: string;
  debounceMs?: number;
  onSearch?: (results: any) => void; // recibiendo resultados
  width?: string;
  height?: string;
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  focusRingColor?: string;
  iconColor?: string;
  disabled?: boolean;
  className?: string;
}

export const InputSearchDataTable: React.FC<InputSearchDataTableProps> = ({
  placeholder = "Buscar...",
  defaultValue = "",
  fetchUrl,
  debounceMs = 400,
  onSearch, // ⚠ aquí debe estar definido
  width = "w-full",
  height = "h-10",
  bgColor = "bg-gray-50",
  textColor = "text-gray-800",
  borderColor = "border-gray-300",
  focusRingColor = "focus:ring-blue-500",
  iconColor = "text-gray-500",
  disabled = false,
  className,
}) => {
  const { addToast } = useUI();
  const [value, setValue] = useState(defaultValue);

  const { data, loading, setQuery } = useDebouncedFetch(fetchUrl || "", {
    delay: debounceMs,
    skip: !fetchUrl,
  });

  useEffect(() => {
    if (data) {
      onSearch?.(data); // Devuelve los resultados al parent
    }
  }, [data, onSearch]);

  const handleSearch = () => {
    if (!value.trim()) {
      addToast({
        id: crypto.randomUUID(),
        type: "warning",
        message: "Escribe algo para buscar",
      });
      return;
    }
    setQuery(value.trim());
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  return (
    <div
      className={clsx(
        "relative flex items-center rounded-md border transition-colors",
        width,
        height,
        bgColor,
        borderColor,
        "focus-within:ring-2",
        focusRingColor,
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <input
        type="search"
        value={value}
        disabled={disabled}
        onChange={(e) => {
          setValue(e.target.value);
          onSearch?.(e.target.value); // Llama a redux en cada cambio
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={clsx(
          "w-full h-full bg-transparent outline-none px-3 pr-10 text-sm",
          textColor
        )}
      />

      <button
        type="button"
        onClick={handleSearch}
        disabled={disabled || loading}
        className={clsx(
          "absolute right-2 flex items-center justify-center",
          iconColor,
          "hover:text-blue-600 transition-colors"
        )}
      >
        <IoIosSearch size={20} />
      </button>
    </div>
  );
};
