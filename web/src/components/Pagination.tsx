import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const getPageNumbers = (currentPage: number, totalPages: number): Array<number | "..."> => {
  const pages: Array<number | "..."> = [];
  const windowSize = 1;

  for (let page = 1; page <= totalPages; page++) {
    const isEdge = page === 1 || page === totalPages;
    const isNearCurrent = Math.abs(page - currentPage) <= windowSize;

    if (isEdge || isNearCurrent) {
      pages.push(page);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return pages;
};

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <nav aria-label="Paginação de eventos" className="flex items-center justify-center gap-1.5 my-4 font-mono">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Página anterior"
        className="flex items-center justify-center w-9 h-9 rounded-lg border-2 border-stone-200 dark:border-mockup-border bg-mockup-paper/80 dark:bg-mockup-surface/80 text-stone-500 dark:text-stone-400 hover:text-mockup-teal hover:border-mockup-teal disabled:opacity-40 disabled:hover:text-stone-500 disabled:hover:border-stone-200 dark:disabled:hover:border-mockup-border disabled:cursor-not-allowed cursor-pointer transition-all"
      >
        <ChevronLeft size={16} />
      </button>

      {pageNumbers.map((page, index) =>
        page === "..." ? (
          <span key={`ellipsis-${index}`} className="w-9 h-9 flex items-center justify-center text-sm text-stone-400 select-none">
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? "page" : undefined}
            className={`w-9 h-9 rounded-lg text-sm font-bold cursor-pointer transition-all ${
              page === currentPage
                ? "bg-mockup-orange text-white border-2 border-mockup-border shadow-stamp-sm"
                : "border-2 border-stone-200 dark:border-mockup-border bg-mockup-paper/80 dark:bg-mockup-surface/80 text-stone-600 dark:text-stone-300 hover:border-mockup-teal hover:text-mockup-teal"
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Próxima página"
        className="flex items-center justify-center w-9 h-9 rounded-lg border-2 border-stone-200 dark:border-mockup-border bg-mockup-paper/80 dark:bg-mockup-surface/80 text-stone-500 dark:text-stone-400 hover:text-mockup-teal hover:border-mockup-teal disabled:opacity-40 disabled:hover:text-stone-500 disabled:hover:border-stone-200 dark:disabled:hover:border-mockup-border disabled:cursor-not-allowed cursor-pointer transition-all"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
};
