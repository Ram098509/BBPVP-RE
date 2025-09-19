import React from "react";

export default function Pagination({ page, pageCount, onPageChange }) {
  const goToPreviousPage = () => {
    if (page > 1) onPageChange(page - 1);
  };

  const goToNextPage = () => {
    if (page < pageCount) onPageChange(page + 1);
  };

  return (
    <div className="flex justify-center items-center mt-6 gap-4">
      <button
        onClick={goToPreviousPage}
        disabled={page === 1}
        className={`px-4 py-2 rounded bg-blue-500 text-white font-semibold ${
          page === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-600"
        }`}
      >
        Previous
      </button>

      <span className="text-lg font-semibold text-gray-700">
        Page {page} of {pageCount}
      </span>

      <button
        onClick={goToNextPage}
        disabled={page === pageCount}
        className={`px-4 py-2 rounded bg-blue-500 text-white font-semibold ${
          page === pageCount
            ? "opacity-50 cursor-not-allowed"
            : "hover:bg-blue-600"
        }`}
      >
        Next
      </button>
    </div>
  );
}
