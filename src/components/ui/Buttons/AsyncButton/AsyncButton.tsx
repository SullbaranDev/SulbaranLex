"use client";
import { useState } from "react";
import clsx from "clsx";
import { Spinner } from "../../Loaders/Spinner/Spinner";
import type { AsyncButtonProps } from "./async-button.types";

type AsyncButtonState = "idle" | "loading" | "success";

export function AsyncButton({
  icon,
  idleText,
  loadingText = "Cargando...",
  successText = "Listo",
  onAction,
  disabled = false,
}: AsyncButtonProps) {
  const [state, setState] = useState<AsyncButtonState>("idle");
  const [hover, setHover] = useState(false);

  const handleClick = async () => {
    if (disabled || state === "loading") return;

    setState("loading");
    try {
      await onAction();
      setState("success");
      setTimeout(() => setState("idle"), 1500);
    } catch {
      setState("idle");
    }
  };

  const buttonText =
    state === "idle"
      ? idleText
      : state === "loading"
      ? loadingText
      : successText;

  const showSpinner = state === "loading";

  return (
    <button
      type="button"
      aria-busy={state === "loading"}
      disabled={disabled || state === "loading"}
      onClick={handleClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={clsx(
        "flex items-center gap-3 overflow-hidden rounded-full transition-all duration-300 ease-in-out bg-blue-600 text-white disabled:opacity-50",
        hover || state !== "idle" ? "w-48 h-12 px-4" : "w-12 h-12 justify-center"
      )}
    >
      {/* ICONO / SPINNER */}
      <span className="shrink-0 flex h-6 w-6 items-center justify-center">
        {showSpinner ? (
          <Spinner TailwindBorderColor="border-white" size="sm" className="border-white" />
        ) : (
          <span className="ml-2.5">
            {icon}

          </span>
        )}
      </span>

      {/* TEXTO */}
      <span
        className={clsx(
          "overflow-hidden transition-all duration-300 whitespace-nowrap",
          hover || state !== "idle" ? "opacity-100 max-w-full" : "opacity-0 max-w-0"
        )}
      >
        {buttonText}
      </span>
    </button>
  );
}