"use client";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { exit } from "process";
import React, { SetStateAction, useEffect, useState } from "react";
export type Paginatetypes = {
  page: number;
  limit: number;
  total: number;
  numberOfPages: number;
  orderBy: any;
  setPageRequest: any;
};

export function PaginationHome({
  page,
  limit,
  total,
  orderBy,
  numberOfPages,
  setPageRequest,
}: Partial<Paginatetypes>) {
  const handleNextPage = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (numberOfPages && page && page <= numberOfPages) {
      setPageRequest((prev: any) => {
        return {
          ...prev,
          page: prev.page + 1,
        };
      });
    }
  };
  const handlePreviousPage = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (page && page >= 2) {
      setPageRequest((prev: any) => {
        return {
          ...prev,
          page: prev.page - 1,
        };
      });
    }
  };
  const getPage = (page: number) => {};

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <Button
            variant={"outline"}
            disabled={page == 1}
            className={` border w-fit  `}
            onClick={handlePreviousPage}
          >
            <PaginationPrevious />
          </Button>
        </PaginationItem>
        {numberOfPages &&
          Array.from({ length: numberOfPages }, (_, i) => i + 1).map(
            (_, index) => {
              const currentPage = index + 1;
              // if (index==5)

              return (
                <PaginationItem key={index}>
                  <PaginationLink isActive={currentPage == page}>
                    {currentPage}
                  </PaginationLink>
                </PaginationItem>
              );
            }
          )}

        {/* <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem> */}

        <PaginationItem>
          <Button
            disabled={page == numberOfPages}
            onClick={handleNextPage}
            variant={"outline"}
          >
            <PaginationNext />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
