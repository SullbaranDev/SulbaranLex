"use client";
import { useEffect } from "react";
import { Toast, type ToastType } from "./Toast";
import { useUI } from "../../../hooks/useUI";

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useUI();
const typedToasts: { id: string; type: ToastType; message: string }[] = toasts;

  useEffect(() => {
    // auto dismiss
    const timers = toasts.map((t) =>
      setTimeout(() => removeToast(t.id), 3000)
    );

    return () => timers.forEach((t) => clearTimeout(t));
  }, [toasts, removeToast]);

  if (typedToasts.length === 0) return null;

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col items-end">
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onClose={removeToast} />
      ))}
    </div>
  );
};