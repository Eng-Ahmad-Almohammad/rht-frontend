'use client';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Pagination = ({ totalCount, pageSize, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(totalCount / pageSize);
  const maxPagesToShow = 5;
  const [chunkStart, setChunkStart] = useState(1);
  const { t } = useTranslation(['translation']);

  // Calculate the current chunk of pages
  const chunkEnd = Math.min(chunkStart + maxPagesToShow - 1, totalPages);
  const currentChunk = Array.from(
    { length: chunkEnd - chunkStart + 1 },
    (_, i) => chunkStart + i
  );

  // Handlers for navigating chunks
  const handleNextChunk = () => {
    if (chunkEnd < totalPages) {
      setChunkStart(chunkStart + maxPagesToShow);
    }
  };

  const handlePreviousChunk = () => {
    if (chunkStart > 1) {
      setChunkStart(chunkStart - maxPagesToShow);
    }
  };

  return (
    <div className="flex items-center justify-center mt-4">
      {/* Previous Button */}
      {currentChunk.length > 0 ? (
        <>
          <button
            onClick={handlePreviousChunk}
            disabled={chunkStart === 1}
            className={`px-3 py-1 rounded mx-3 ${
              chunkStart === 1
                ? 'bg-gray-300 text-gray-500'
                : 'bg-primary-darkGreen text-white hover:bg-primary-green'
            }`}
          >
            {t('previous')}
          </button>

          {/* Page Numbers */}
          {currentChunk.map(page => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-3 py-1 rounded mx-1 ${
                page === currentPage
                  ? 'bg-primary-darkGreen text-white font-bold'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {page}
            </button>
          ))}

          {/* Next Button */}
          <button
            onClick={handleNextChunk}
            disabled={chunkEnd === totalPages}
            className={`px-3 py-1 rounded mx-3 ${
              chunkEnd === totalPages
                ? 'bg-gray-300 text-gray-500'
                : 'bg-primary-darkGreen text-white hover:bg-primary-green'
            }`}
          >
            {t('next')}
          </button>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};

export default Pagination;
