import { useEffect, useState } from 'react';

interface UsePaginationProps<T> {
  data: T | null;
  pageSize: number;
  currentPage: number;
  setPageSize: (size: number) => void;
  setCurrentPage: (page: number) => void;
  getTotalItems: (data: T) => number;
}

export const usePagination = <T extends { result?: string; meta?: any }>(
  {
    data,
    pageSize,
    currentPage,
    setPageSize,
    setCurrentPage,
    getTotalItems
  }: UsePaginationProps<T>
) => {
        const [totalItems, setTotalItems] = useState(0);
        
        useEffect(() => {
          if (data?.result === 'success') {
            const total = getTotalItems(data);
            setTotalItems(total);

            const totalPages = Math.ceil(total / pageSize);
            if (currentPage > totalPages && totalPages > 0) {
              setCurrentPage(totalPages);
            }
          }
        }, [data, pageSize, currentPage, getTotalItems, setCurrentPage]);

        const handlePageChange = (page: number, newPageSize?: number) => {
          const updatedPageSize = newPageSize && newPageSize !== pageSize ? newPageSize : pageSize;
          const totalPages = Math.ceil(totalItems / updatedPageSize);

          const clampedPage = Math.min(page, totalPages || 1);

          if (newPageSize && newPageSize !== pageSize) {
            setPageSize(newPageSize);
            setCurrentPage(1);
          } else {
            setCurrentPage(clampedPage);
          }

          window.scrollTo({ top: 0, behavior: 'smooth' });
        };


  return {
    totalItems,
    handlePageChange
  };
};
