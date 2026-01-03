import React from "react";
import clsx from "clsx";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void; // Callback de recuperación
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "Ocurrió un error",
  description = "No pudimos cargar la información. Intenta nuevamente.",
  onRetry,
  className,
}) => {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center p-8 border border-red-300 rounded-md text-center",
        className
      )}
    >
      <div className="text-5xl mb-4">⚠️</div>
      <h3 className="text-lg font-semibold text-red-700">{title}</h3>
      <p className="text-gray-500 mt-2">{description}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Reintentar
        </button>
      )}
    </div>
  );
};

ErrorState.displayName = "ErrorState";