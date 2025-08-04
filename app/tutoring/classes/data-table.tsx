"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React from "react";
import SendLink from "@/components/tutoring/SendLink";
import ConfirmLesson from "@/components/tutoring/ConfirmLesson";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [rowSelection, setRowSelection] = React.useState({});
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      rowSelection,
    },
  });

  return (
    <div className="rounded-md border">
      {table.getFilteredSelectedRowModel().rows.length === 1 && (
        <div className="flex space-x-2">
          <SendLink
            classID={
              (
                table.getFilteredSelectedRowModel().rows[0].original as {
                  id: string;
                }
              ).id
            }
          />
        </div>
      )}
      {table.getFilteredSelectedRowModel().rows.length === 1 && (
        <div className="flex space-x-2">
          <ConfirmLesson
            classID={
              (
                table.getFilteredSelectedRowModel().rows[0].original as {
                  id: string;
                }
              ).id
            }
          />
        </div>
      )}

      <div className="flex items-center space-x-4 my-2">
        <span className="flex items-center space-x-1">
          <span className="w-4 h-4 rounded bg-red-500 inline-block" />
          <span className="text-sm">No lessons booked</span>
        </span>
        <span className="flex items-center space-x-1">
          <span className="w-4 h-4 rounded bg-green-500 inline-block" />
          <span className="text-sm">Booked lessons</span>
        </span>
      </div>
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
