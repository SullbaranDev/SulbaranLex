"use client";
import { forwardRef, useState, TextareaHTMLAttributes } from "react";
import clsx from "clsx";

// 🛡️ Definimos la interfaz extendiendo los atributos nativos de un textarea
interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, helperText, error, value, onChange, className, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    
    const hasError = !!error;
    // Aseguramos que detecte el valor incluso si es un string vacío enviado por React Hook Form
    const hasValue = value !== undefined && value !== null && value !== "";

    const labelClasses = clsx(
      "absolute left-3 transition-all duration-200 px-1 pointer-events-none z-10",
      (focused || hasValue)
        ? "top-1 text-xs text-blue-600 bg-white" 
        : "top-4 text-sm text-gray-500",
      hasError && "text-red-600",
    );

    return (
      <div className="relative w-full">
        <div className="relative">
          <textarea
            ref={ref}
            value={value}
            onChange={onChange}
            onFocus={(e) => {
              setFocused(true);
              props.onFocus?.(e); // Mantenemos soporte para onFocus externo
            }}
            onBlur={(e) => {
              setFocused(false);
              props.onBlur?.(e); // Mantenemos soporte para onBlur externo
            }}
            className={clsx(
              "peer w-full rounded-md px-3 pt-6 pb-2 text-sm outline-none transition-all duration-200 min-h-[150px] bg-amber-50/30 resize-none",
              focused 
                ? "shadow-[0_0_0_2px_rgba(59,130,246,0.5)] border-transparent" 
                : "border border-gray-200 shadow-sm",
              hasError && "shadow-[0_0_0_2px_rgba(239,68,68,0.5)] border-transparent",
              className
            )}
            {...props}
          />
          {label && <label className={labelClasses}>{label}</label>}
        </div>
        
        <div className="h-5 mt-1">
          {error ? (
            <span className="text-xs text-red-600 animate-in fade-in slide-in-from-top-1">
              {error}
            </span>
          ) : (
            helperText && <span className="text-xs text-gray-400">{helperText}</span>
          )}
        </div>
      </div>
    );
  }
);

TextArea.displayName = "TextArea";