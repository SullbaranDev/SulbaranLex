import { forwardRef } from "react";
import clsx from "clsx";
import type { InputTextProps } from "./input-text.types";

export const InputText = forwardRef<HTMLInputElement, InputTextProps>(
  ({ label, helperText, error, id, className, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <div className="flex flex-col gap-1">
        {/* LABEL */}
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-gray-700"
          >
            {label}
          </label>
        )}

        {/* INPUT */}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${inputId}-error` : `${inputId}-helper`
          }
          className={clsx(
            "bg-amber-50 rounded-md border px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2",
            error
              ? "border-4 border-red-500 focus:ring-red-300"
              : "border-gray-300 focus:ring-blue-300",
            className
          )}
          {...props}
        />

        {/* HELPER / ERROR */}
        {error ? (
          <span
            id={`${inputId}-error`}
            className="text-xs text-red-600"
          >
            {error}
          </span>
        ) : (
          helperText && (
            <span
              id={`${inputId}-helper`}
              className="text-xs text-gray-500"
            >
              {helperText}
            </span>
          )
        )}
      </div>
    );
  }
);

InputText.displayName = "InputText";