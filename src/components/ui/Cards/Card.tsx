import React from "react";
import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

interface CardCompound {
  Header: React.FC<{
    children: React.ReactNode;
    className?: string;
    bgColor?: string;
    textColor?: string;
    center?: boolean;
  }>;
  Body: React.FC<{
    children: React.ReactNode;
    className?: string;
    bgColor?: string;
    textColor?: string;
  }>;
  Footer: React.FC<{
    children: React.ReactNode;
    className?: string;
    bgColor?: string;
    textColor?: string;
    center?: boolean;
  }>;
}

const Card: React.FC<CardProps> & CardCompound = ({ children, className }) => {
  return (
    <div
      className={clsx(
        "rounded-lg shadow-md border border-gray-200 dark:border-gray-700",
        "bg-white dark:bg-gray-800",
        className
      )}
    >
      {children}
    </div>
  );
};

// Header
Card.Header = ({ children, className, bgColor, textColor, center = true }) => (
  <div
    className={clsx(
      "px-4 py-2 border-b border-gray-200 dark:border-gray-700 font-semibold",
      center && "flex justify-center items-center",
      bgColor,
      textColor,
      className
    )}
  >
    {children}
  </div>
);

// Body
Card.Body = ({ children, className, bgColor, textColor }) => (
  <div
    className={clsx(
      "px-4 py-2",
      bgColor,
      textColor,
      className
    )}
  >
    {children}
  </div>
);

// Footer
Card.Footer = ({ children, className, bgColor, textColor, center = true }) => (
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
  </div>
);

export { Card };