"use client";
import type { ReactNode } from "react";
import ReactDOM from "react-dom";
import clsx from "clsx";
import { useUI } from "../../../hooks/useUI";

interface ModalProps {
  id: string;
  children: ReactNode;
  className?: string;
}

interface ModalCompound {
  Header: React.FC<{ children: ReactNode; className?: string }>;
  Body: React.FC<{ children: ReactNode; className?: string }>;
  Footer: React.FC<{ children: ReactNode; className?: string }>;
}

const Modal: React.FC<ModalProps> & ModalCompound = ({
  id,
  children,
  className,
}) => {
  const { modals, closeModal } = useUI();
  const isOpen = !!modals[id];

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={() => closeModal(id)}
    >
      <div
        className={clsx(
          "bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-lg w-full",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body
  );
};


Modal.Header = ({ children, className }) => (
  <div
    className={clsx(
      "px-4 py-2 border-b border-gray-200 dark:border-gray-700 font-semibold",
      className
    )}
  >
    {children}
  </div>
);

Modal.Body = ({ children, className }) => (
  <div className={clsx("px-4 py-4", className)}>{children}</div>
);

Modal.Footer = ({ children, className }) => (
  <div
    className={clsx(
      "px-4 py-2 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-2",
      className
    )}
  >
    {children}
  </div>
);

export { Modal };