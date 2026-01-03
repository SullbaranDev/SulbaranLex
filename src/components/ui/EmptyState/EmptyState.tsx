import React from "react";
import clsx from "clsx";

export type EmptyStateVariant = "noData" | "error" | "filtered";

interface EmptyStateProps {
  variant?: EmptyStateVariant;
  title?: string;
  description?: string;
  action?: React.ReactNode; // Botón o CTA opcional
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  variant = "noData",
  title,
  description,
  action,
  className,
}) => {
  const defaultTitles = {
    noData: "No hay datos",
    error: "Algo salió mal",
    filtered: "No se encontraron resultados",
  };

  const defaultDescriptions = {
    noData: "Aún no se han registrado datos en este módulo.",
    error: "Ocurrió un error al cargar la información. Intenta de nuevo.",
    filtered: "No se encontraron resultados con los filtros aplicados.",
  };

  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center p-8 border border-dashed border-gray-300 rounded-md text-center",
        className
      )}
    >
      <div className="text-5xl mb-4">
        {variant === "error" ? "⚠️" : "📭"}
      </div>
      <h3 className="text-lg font-semibold text-gray-700">
        {title ?? defaultTitles[variant]}
      </h3>
      <p className="text-gray-500 mt-2">
        {description ?? defaultDescriptions[variant]}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

EmptyState.displayName = "EmptyState";