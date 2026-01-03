import { forwardRef, useState } from "react";
import clsx from "clsx";
import type { DateInputProps } from "./date-input.types";

export const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  ({ label, helperText, error, minAge = 18, id, className, ...props }, ref) => {
    const inputId = id ?? props.name;
    const [internalError, setInternalError] = useState<string | undefined>(error);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      if (!value) {
        setInternalError(undefined);
        return;
      }

      const selectedDate = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - selectedDate.getFullYear();
      const monthDiff = today.getMonth() - selectedDate.getMonth();
      const dayDiff = today.getDate() - selectedDate.getDate();
      // Ajuste si no ha cumplido años aún este año
      const realAge = monthDiff < 0 || (monthDiff === 0 && dayDiff < 0) ? age - 1 : age;

      if (realAge < minAge) {
        setInternalError(`Debes ser mayor de ${minAge} años`);
      } else {
        setInternalError(undefined);
      }

      if (props.onChange) props.onChange(e);
    };

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
            {label}
          </label>
        )}

        <input
          ref={ref}
          type="date"
          id={inputId}
          aria-invalid={!!internalError}
          aria-describedby={internalError ? `${inputId}-error` : `${inputId}-helper`}
          onChange={handleChange}
          className={clsx(
            "rounded-md border px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2",
            internalError ? "border-red-500 focus:ring-red-300" : "border-gray-300 focus:ring-blue-300",
            className
          )}
          {...props}
        />

        {internalError ? (
          <span id={`${inputId}-error`} className="text-xs text-red-600">
            {internalError}
          </span>
        ) : (
          helperText && (
            <span id={`${inputId}-helper`} className="text-xs text-gray-500">
              {helperText}
            </span>
          )
        )}
      </div>
    );
  }
);

DateInput.displayName = "DateInput";