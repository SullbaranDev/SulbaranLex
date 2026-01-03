import clsx from "clsx";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  TailwindBorderColor: string;
  colorClassName?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = "md",
  colorClassName = "border-blue-600",
  TailwindBorderColor,
  className,
}) => {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-4",
    lg: "w-16 h-16 border-4",
  };

  return (
    <span
      role="status"
      aria-live="polite"
      className={clsx(
        "inline-block animate-spin rounded-full border border-t-transparent",
        sizeClasses[size],
        colorClassName,
        TailwindBorderColor,
        className
      )}
    />
  );
};

Spinner.displayName = "Spinner";
