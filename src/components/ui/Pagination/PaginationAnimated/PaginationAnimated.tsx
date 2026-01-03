"use client";
import React, { useEffect, useState } from "react";
import clsx from "clsx";
import { PaginationTooltip } from "./PaginationTooltip";

interface PaginationAnimatedProps {
  pagination: {
    page: number;
    totalPages: number;
    setPage: (page: number) => void;
    next: () => void;
    prev: () => void;
  };
  siblingCount?: number;
  className?: string;
}

export const PaginationAnimated: React.FC<PaginationAnimatedProps> = ({
  pagination,
  siblingCount = 1,
  className,
}) => {
  const { page, totalPages, setPage, next, prev } = pagination;

  const [prevPage, setPrevPage] = useState(page);

  useEffect(() => {
    setPrevPage(page);
  }, [page]);

  if (totalPages <= 1) return null;

  const createPageArray = () => {
    const pages: (number | string)[] = [];
    const totalNumbers = siblingCount * 2 + 5;

    if (totalPages <= totalNumbers) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      const leftSibling = Math.max(page - siblingCount, 2);
      const rightSibling = Math.min(page + siblingCount, totalPages - 1);

      pages.push(1);

      if (leftSibling > 2) pages.push("...");

      for (let i = leftSibling; i <= rightSibling; i++) {
        pages.push(i);
      }

      if (rightSibling < totalPages - 1) pages.push("...");

      pages.push(totalPages);
    }

    return pages;
  };

  const pages = createPageArray();

  return (
    <nav
      className={clsx(
        "flex items-center justify-center gap-2 mb-5 flex-wrap",
        className
      )}
      role="navigation"
      aria-label="Pagination Navigation"
    >
      {/* First */}
      <button
        onClick={() => setPage(1)}
        disabled={page === 1}
        aria-label="First page"
        className="px-3 py-1 rounded-full border bg-white disabled:opacity-50"
      >
        {"<<"}
      </button>

      {/* Prev */}
      <button
        onClick={prev}
        disabled={page === 1}
        aria-label="Previous page"
        className="px-3 py-1 rounded-full border bg-white disabled:opacity-50"
      >
        Prev
      </button>

      {/* Pages */}
      {pages.map((p, i) =>
        p === "..." ? (
          <PaginationTooltip key={`ellipsis-${i}`} content="Páginas omitidas">
            <span className="px-3 py-1 text-gray-400 select-none">…</span>
          </PaginationTooltip>
        ) : (
          <button
            key={p}
            onClick={() => setPage(p as number)}
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
            className={clsx(
              "px-3 py-1 rounded-full border transition-transform",
              p === page
                ? "bg-blue-600 text-white scale-110 shadow"
                : "bg-white text-gray-700 hover:bg-gray-100",
              prevPage < page
                ? "animate-slide-left"
                : prevPage > page
                ? "animate-slide-right"
                : "animate-fade-in"
            )}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={next}
        disabled={page === totalPages}
        aria-label="Next page"
        className="px-3 py-1 rounded-full border bg-white disabled:opacity-50"
      >
        Next
      </button>

      {/* Last */}
      <button
        onClick={() => setPage(totalPages)}
        disabled={page === totalPages}
        aria-label="Last page"
        className="px-3 py-1 rounded-full border bg-white disabled:opacity-50"
      >
        {">>"}
      </button>
    </nav>
  );
};

PaginationAnimated.displayName = "PaginationAnimated";



// import { useSearchParams } from "react-router-dom";

// const [params, setParams] = useSearchParams();

// useEffect(() => {
//   const pageFromUrl = Number(params.get("page")) || 1;
//   pagination.setPage(pageFromUrl);
// }, []);

// const handlePageChange = (page: number) => {
//   pagination.setPage(page);
//   setParams(prev => {
//     prev.set("page", String(page));
//     // prev.set("search", searchValue);
//     // prev.set("category", category);
//     return prev;
//   });
// };