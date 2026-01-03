"use client";
import { forwardRef, useState } from "react";
import clsx from "clsx";
import { BiChevronDown } from "react-icons/bi";

interface SelectBaseProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const SelectBase = forwardRef<HTMLSelectElement, SelectBaseProps>(
  ({ label, error, options, value, onChange, className, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const hasValue = value !== "" && value !== undefined;

    return (
      <div className="relative w-full">
        <div className="relative">
          <select
            ref={ref}
            value={value}
            onChange={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={clsx(
              "peer w-full appearance-none rounded-md px-3 pt-5 pb-2 text-sm outline-none transition-all duration-200 bg-white text-black",
              focused ? "shadow-[0_0_0_2px_rgba(59,130,246,0.5)] border-transparent" : "border border-gray-200 shadow-sm",
              error && "shadow-[0_0_0_2px_rgba(239,68,68,0.5)] border-transparent",
              className
            )}
            {...props}
          >
            <option className="text-black-500" value="" disabled hidden></option>
            {options.map((opt) => (
              <option className="text-black-500" key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Icono de flecha personalizado */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
            <BiChevronDown size={20} />
          </div>

          {label && (
            <label
              className={clsx(
                "absolute left-3 transition-all duration-200 px-1 pointer-events-none",
                focused || hasValue
                  ? "top-1 text-xs text-blue-600"
                  : "top-1/2 -translate-y-1/2 text-sm text-gray-500",
                error && "text-red-600"
              )}
            >
              {label}
            </label>
          )}
        </div>
        <div className="h-5 mt-1">
          {error && <span className="text-xs text-red-600">{error}</span>}
        </div>
      </div>
    );
  }
);

SelectBase.displayName = "SelectBase";