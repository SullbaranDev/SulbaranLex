import { forwardRef } from "react";
import clsx from "clsx";
import type { SelectProps } from "./select.types";

export const Select = forwardRef<
  HTMLSelectElement,
  SelectProps
>(({ label, helperText, error, id, className, children, ...props }, ref) => {
  const selectId = id ?? props.name;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}

      <select
        ref={ref}
        id={selectId}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${selectId}-error` : `${selectId}-helper`
        }
        className={clsx(
          "rounded-md border bg-white px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2",
          error
            ? "border-red-500 focus:ring-red-300"
            : "border-gray-300 focus:ring-blue-300",
          className
        )}
        {...props}
      >
        {children}
      </select>

      {error ? (
        <span
          id={`${selectId}-error`}
          className="text-xs text-red-600"
        >
          {error}
        </span>
      ) : (
        helperText && (
          <span
            id={`${selectId}-helper`}
            className="text-xs text-gray-500"
          >
            {helperText}
          </span>
        )
      )}
    </div>
  );
});

Select.displayName = "Select";