import clsx from "clsx";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  onClose: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ id, type, message, onClose }) => {
  const bgColor = {
    success: "bg-green-500",
    error: "bg-red-500",
    warning: "bg-yellow-500",
    info: "bg-blue-500",
  }[type];

  return (
    <div
      className={clsx(
        "min-w-62.5 max-w-sm text-white px-4 py-3 rounded shadow-lg flex items-center justify-between mb-3 animate-slide-in-right",
        bgColor
      )}
      role="alert"
    >
      <span>{message}</span>
      <button
        onClick={() => onClose(id)}
        className="ml-4 text-white font-bold hover:opacity-75 transition"
        aria-label="Cerrar notificación"
      >
        ×
      </button>
    </div>
  );
};