import React, { type ReactNode } from "react";
import clx from "clsx";

interface CardCRMLegalProps {
  children: ReactNode;
  bgColor?: string; // Fondo configurable, ej: "bg-white", "bg-gray-50"
  padding?: string; // Padding configurable, ej: "p-4", "p-6"
  shadow?: string; // Sombra configurable, ej: "shadow-lg", "shadow-md"
  rounded?: string; // Bordes redondeados, ej: "rounded-lg", "rounded-xl"
  className?: string; // Clases adicionales opcionales
}

export const CardCRMLegal: React.FC<CardCRMLegalProps> = ({
  children,
  bgColor = "bg-white",
  padding = "p-4",
  shadow = "shadow-lg",
  rounded = "rounded-xl",
  className,
}) => {
  const cardClasses = clx(
    bgColor,
    padding,
    shadow,
    rounded,
    "transition-all duration-200",
    className
  );

  return <div className={cardClasses}>{children}</div>;
};