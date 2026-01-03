import React from "react";
import clsx from "clsx";
import { PaginationTooltip } from "./PaginationTooltip"; // Necesitarás un componente Tooltip básico

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number; // número de páginas visibles a los lados del actual
  className?: string;
}

export const PaginationAdvanced: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
  className,
}) => {
  if (totalPages <= 1) return null;

  const createPageArray = () => {
    const pages: (number | string)[] = [];
    const totalNumbers = siblingCount * 2 + 5;

    if (totalPages <= totalNumbers) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      const leftSiblingIndex = Math.max(currentPage - siblingCount, 2);
      const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages - 1);

      pages.push(1);

      if (leftSiblingIndex > 2) pages.push("...");

      for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) pages.push(i);

      if (rightSiblingIndex < totalPages - 1) pages.push("...");

      pages.push(totalPages);
    }

    return pages;
  };

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  const handleFirst = () => onPageChange(1);
  const handleLast = () => onPageChange(totalPages);

  const pages = createPageArray();

  return (
    <nav
      className={clsx("flex items-center justify-center space-x-2 mb-5 flex-wrap", className)}
      role="navigation"
      aria-label="Pagination Navigation"
    >
      {/* Primera página */}
      <button
        onClick={handleFirst}
        disabled={currentPage === 1}
        className={clsx(
          "px-3 py-1 rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed",
        )}
        aria-label="First Page"
      >
        {"<<"}
      </button>

      {/* Prev */}
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className={clsx(
          "px-3 py-1 rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed",
        )}
        aria-label="Previous Page"
      >
        Prev
      </button>

      {/* Páginas */}
      {pages.map((page, index) =>
        page === "..." ? (
          <PaginationTooltip key={index} content="Páginas omitidas">
            <span className="px-3 py-1 text-gray-500 select-none cursor-default transition">
              ...
            </span>
          </PaginationTooltip>
        ) : (
          <button
            key={index}
            onClick={() => onPageChange(page as number)}
            className={clsx(
              "px-3 py-1 rounded-full border border-gray-300 hover:bg-gray-100 transition transform hover:scale-105",
              page === currentPage
                ? "bg-blue-600 text-white border-blue-600 shadow-md"
                : "bg-white text-gray-700",
            )}
            aria-current={page === currentPage ? "page" : undefined}
            aria-label={`Page ${page}`}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={clsx(
          "px-3 py-1 rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed",
        )}
        aria-label="Next Page"
      >
        Next
      </button>

      {/* Última página */}
      <button
        onClick={handleLast}
        disabled={currentPage === totalPages}
        className={clsx(
          "px-3 py-1 rounded-full border border-gray-300 bg-white hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed",
        )}
        aria-label="Last Page"
      >
        {">>"}
      </button>
    </nav>
  );
};

PaginationAdvanced.displayName = "Pagination";