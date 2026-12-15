import { useState } from "react";
import { Pagination as BootstrapPagination } from "react-bootstrap";
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const [showAllPages, setShowAllPages] = useState(false);
  const pageCount = Math.max(1, Number(totalPages) || 1);
  const activePage = Math.min(pageCount, Math.max(1, Number(currentPage) || 1));
  if (pageCount <= 1) return null;
  const visibleCount = Math.min(5, pageCount);
  const startPage = showAllPages
    ? 1
    : Math.max(1, Math.min(activePage - 2, pageCount - visibleCount));
  const visiblePages = Array.from(
    { length: showAllPages ? pageCount : visibleCount },
    (_, index) => (showAllPages ? index + 1 : startPage + index),
  );
  return (
    <BootstrapPagination className="justify-content-center mt-4">
      {showAllPages && (
        <BootstrapPagination.Prev
          onClick={() => setShowAllPages(false)}
          aria-label="Show fewer pages"
          title="Show fewer pages"
        />
      )}
      {visiblePages.map((number) => (
        <BootstrapPagination.Item
          key={number}
          active={activePage === number}
          onClick={() => onPageChange(number)}
          aria-label={`Go to page ${number}`}
        >
          {number}
        </BootstrapPagination.Item>
      ))}
      {!showAllPages && pageCount > 5 && (
        <BootstrapPagination.Ellipsis disabled />
      )}
      {!showAllPages && pageCount > 5 && (
        <BootstrapPagination.Next
          onClick={() => setShowAllPages(true)}
          aria-label="Show all pages"
          title="Show all pages"
        />
      )}
    </BootstrapPagination>
  );
}
