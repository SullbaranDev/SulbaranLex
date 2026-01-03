import React from "react";
import clsx from "clsx";

interface CardProps {
  children?: React.ReactNode;
  className?: string;
}

interface CardCompound {
  Header: React.FC<{
    children: React.ReactNode;
    className?: string;
    bgColor?: string;
    textColor?: string;
    center?: boolean;
    badge?: React.ReactNode;
  }>;
  Body: React.FC<{
    children?: React.ReactNode; // ahora opcional
    className?: string;
    bgColor?: string;
    textColor?: string;
    loading?: boolean;
    skeletonProps?: { width?: string | number; height?: string | number }[];
  }>;
  Footer: React.FC<{
    children: React.ReactNode;
    className?: string;
    bgColor?: string;
    textColor?: string;
    center?: boolean;
    actions?: React.ReactNode;
  }>;
}

const CardPro: React.FC<CardProps> & CardCompound = ({ children, className }) => {
  return (
    <div
      className={clsx(
        "rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800",
        className
      )}
    >
      {children}
    </div>
  );
};

// Header
CardPro.Header = ({ children, className, bgColor, textColor, center = true, badge }) => (
  <div
    className={clsx(
      "px-4 py-2 border-b border-gray-200 dark:border-gray-700 font-semibold",
      center && "flex justify-center items-center gap-2",
      bgColor,
      textColor,
      className
    )}
  >
    {children}
    {badge && badge}
  </div>
);

// Body
CardPro.Body = ({
  children,
  className,
  bgColor,
  textColor,
  loading = false,
  skeletonProps,
}) => (
  <div className={clsx("px-4 py-2", bgColor, textColor, className)}>
    {loading ? (
      <>
        {skeletonProps?.map((props, i) => (
          <div
            key={i}
            className="h-5 w-full bg-gray-200 rounded animate-pulse my-1"
            style={{ width: props.width, height: props.height }}
          />
        )) || <div className="h-20 w-full bg-gray-200 rounded animate-pulse" />}
      </>
    ) : (
      children
    )}
  </div>
);

// Footer
CardPro.Footer = ({ children, className, bgColor, textColor, center = true, actions }) => (
  <div
    className={clsx(
      "px-4 py-2 border-t border-gray-200 dark:border-gray-700 flex gap-2",
      center && "justify-center items-center",
      bgColor,
      textColor,
      className
    )}
  >
    {children}
    {actions && actions}
  </div>
);

export { CardPro };