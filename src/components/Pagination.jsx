"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@heroui/react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <Button
        isIconOnly
        variant="ghost"
        onPress={() => onPageChange(currentPage - 1)}
        isDisabled={currentPage === 1}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>

      {pages.map((page) => (
        <Button
          key={page}
          variant={page === currentPage ? "solid" : "ghost"}
          onPress={() => onPageChange(page)}
          className={
            page === currentPage
              ? "bg-primary text-white min-w-10"
              : "min-w-10 text-text dark:text-gray-200"
          }
        >
          {page}
        </Button>
      ))}

      <Button
        isIconOnly
        variant="ghost"
        onPress={() => onPageChange(currentPage + 1)}
        isDisabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}
