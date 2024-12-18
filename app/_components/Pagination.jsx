'use client';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from './button';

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
          <Button
            btnType="button"
            variation="default"
            size="sm"
            onClick={handlePreviousChunk}
            disabled={chunkStart === 1}
            className={`${
              chunkStart === 1
                ? '!bg-gray-300 !text-gray-500'
                : 'hover:!bg-primary-green'
            }`}
          >
            {t('previous')}
          </Button>

          {/* Page Numbers */}
          {currentChunk.map(page => (
            <Button
              btnType="button"
              variation="default"
              size="icon"
              key={page}
              onClick={() => onPageChange(page)}
              className={`${
                page === currentPage
                  ? '!font-bold'
                  : '!bg-gray-200 !text-gray-800 hover:!bg-gray-300'
              }`}
            >
              {page}
            </Button>
          ))}

          {/* Next Button */}
          <Button
            btnType="button"
            variation="default"
            size="sm"
            onClick={handleNextChunk}
            disabled={chunkEnd === totalPages}
            className={`${
              chunkEnd === totalPages
                ? '!bg-gray-300 !text-gray-500'
                : 'hover:!bg-primary-green'
            }`}
          >
            {t('next')}
          </Button>
        </>
      ) : (
        <></>
      )}
    </div>
  );
};

export default Pagination;
