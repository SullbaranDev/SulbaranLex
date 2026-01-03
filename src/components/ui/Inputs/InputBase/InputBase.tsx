import { forwardRef, useState } from "react";
import clsx from "clsx";
import type { InputHTMLAttributes } from "react";
import type { FieldError } from "react-hook-form";
import { BiSolidShow, BiSolidHide } from "react-icons/bi";
import { InputSpinner } from "../../Loaders/InputSpinner/InputSpinner";

export interface InputBaseProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string | FieldError;
  showPasswordToggle?: boolean;
  className?: string;
  invalidCharsRegex?: RegExp;
  invalidCharsMessage?: string;
  checking?: boolean;
  available?: boolean | null;
}

export const InputBase = forwardRef<HTMLInputElement, InputBaseProps>(
  (
    {
      label,
      helperText,
      error,
      id,
      className,
      type = "text",
      showPasswordToggle,
      invalidCharsRegex,
      invalidCharsMessage,
      checking,
      available,
      disabled,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? props.name;
    const [showPassword, setShowPassword] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);
    const [focused, setFocused] = useState(false);

    const inputType = showPasswordToggle
      ? showPassword
        ? "text"
        : "password"
      : type;

    const hasError = !!error || !!localError;
    const hasValue = value !== undefined && value !== "";

    const togglePassword = () => setShowPassword((prev) => !prev);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;

      if (invalidCharsRegex && !invalidCharsRegex.test(val) && val !== "") {
        setLocalError(invalidCharsMessage || "Caracter inválido");
      } else {
        setLocalError(null);
      }

      onChange?.(e);
    };

    const ringClasses = clsx(
      "transition-shadow duration-300 ease-in-out",
      focused
        ? "shadow-[0_0_0_2px_rgba(59,130,246,0.5)]"
        : hasError
        ? "shadow-[0_0_0_2px_rgba(239,68,68,0.5)]"
        : available
        ? "shadow-[0_0_0_2px_rgba(34,197,94,0.5)]"
        : "shadow-sm"
    );

    const labelClasses = clsx(
      "absolute left-3 transition-all duration-200 px-1 pointer-events-none",
      focused || hasValue || disabled
        ? "top-1 text-xs text-blue-600"
        : "top-1/2 -translate-y-1/2 text-sm text-gray-500",
      hasError && "text-red-600",
      available && !hasError && "text-green-600",
      disabled && "text-gray-400 bg-transparent"
    );

    return (
      <div className="relative w-full">
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            value={value}
            disabled={disabled}
            aria-invalid={hasError}
            // 🛡️ Mueve esto al final o hazlo así para que no se pierda:
            {...props}
            onFocus={(e) => {
              setFocused(true); // 🚀 ESTO activa la animación
              props.onFocus?.(e); // 🚀 ESTO activa tu handleFocus del Register
            }}
            onBlur={(e) => {
              setFocused(false); // 🚀 ESTO baja el label si está vacío
              props.onBlur?.(e); // 🚀 ESTO activa tu handleBlur del Register
            }}
            onChange={handleChange}
            className={clsx(
              "peer w-full rounded-md px-3 pt-5 pb-2 text-sm outline-none transition-all duration-200",
              "disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed",
              ringClasses,
              showPasswordToggle && "pr-10",
              className
            )}
          />

          {label && (
            <label htmlFor={inputId} className={labelClasses}>
              {label}
            </label>
          )}

          {showPasswordToggle && (
            <button
              type="button"
              onClick={togglePassword}
              tabIndex={-1}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? (
                <BiSolidShow size={20} />
              ) : (
                <BiSolidHide size={20} />
              )}
            </button>
          )}

          {checking && (
            <div className="absolute top-1/2 right-3 -translate-y-1/2">
              <InputSpinner size="sm" TailwindBorderColor="border-blue-500" />
            </div>
          )}
        </div>

        <div className="h-5 mt-1 relative">
          {(localError ||
            (typeof error === "string" ? error : error?.message)) && (
            <span className="text-xs text-red-600 absolute left-0">
              {localError ||
                (typeof error === "string" ? error : error?.message)}
            </span>
          )}

          {!localError && !error && available && (
            <span className="text-xs text-green-600 absolute left-0">
              Disponible
            </span>
          )}

          {!localError && !error && helperText && (
            <span className="text-xs text-gray-500 absolute left-0">
              {helperText}
            </span>
          )}
        </div>
      </div>
    );
  }
);

InputBase.displayName = "InputBase";
