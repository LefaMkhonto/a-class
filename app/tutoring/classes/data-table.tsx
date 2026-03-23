"use client";

import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,

} from "@tanstack/react-table";
import React from "react";
import { Input } from "@/components/ui/input";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    onColumnFiltersChange: setColumnFilters,
    state: {
      rowSelection,
      columnFilters,
    },
  });

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-lg">
      <div className="p-4 border-b border-gray-200 bg-gray-50 space-y-3">
        <div className="flex flex-wrap gap-4">
          <Input
            placeholder="Filter by subject..."
            value={
              (table.getColumn("subjectLable")?.getFilterValue() as string) ??
              ""
            }
            onChange={(event) =>
              table
                .getColumn("subjectLable")
                ?.setFilterValue(event.target.value)
            }
            className="max-w-sm bg-white"
          />
          <Input
            placeholder="Filter by grade..."
            value={(table.getColumn("grade")?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn("grade")?.setFilterValue(event.target.value)
            }
            className="max-w-sm bg-white"
          />
          <Input
            placeholder="Filter by special case..."
            value={
              (table.getColumn("special_case")?.getFilterValue() as string) ??
              ""
            }
            onChange={(event) =>
              table.getColumn("special_case")?.setFilterValue(event.target.value)
            }
            className="max-w-sm bg-white"
          />
          <Input
            placeholder="Filter by student name..."
            value={
              (table.getColumn("students")?.getFilterValue() as string) ?? ""
            }
            onChange={(event) =>
              table.getColumn("students")?.setFilterValue(event.target.value)
            }
            className="max-w-sm bg-white"
          />
        </div>
        {table.getFilteredSelectedRowModel().rows.length === 1 && (
          <div className="flex flex-wrap items-center gap-2">
            <SendLink
              classID={
                (
                  table.getFilteredSelectedRowModel().rows[0].original as {
                    id: string;
                  }
                ).id
              }
            />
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
      </div>

      <div className="flex flex-wrap items-center gap-3 md:gap-4 px-4 py-3 bg-gray-50 border-b border-gray-200">
        <span className="text-sm font-semibold text-gray-700">
          Class Status:
        </span>
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded bg-red-500 inline-block" />
          <span className="text-xs md:text-sm text-gray-700">
            No lessons booked
          </span>
        </span>
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded bg-green-500 inline-block" />
          <span className="text-xs md:text-sm text-gray-700">
            Booked lessons
          </span>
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
                          header.getContext(),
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
      <div className="flex-1 text-sm text-gray-600 px-4 py-3 bg-gray-50 border-t border-gray-200">
        {table.getFilteredSelectedRowModel().rows.length} of{" "}
        {table.getFilteredRowModel().rows.length} row(s) selected.
      </div>
    </div>
  );
}
