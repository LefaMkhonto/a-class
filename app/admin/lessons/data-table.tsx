"use client";

import React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({
      dateRange: false,
    });

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      columnFilters,
      columnVisibility,
    },
  });

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-lg">
      <div className="p-4 border-b border-gray-200 bg-gray-50 space-y-3">
        <div className="flex flex-wrap gap-4">
          <Input
            placeholder="Filter by tutor name..."
            value={
              (table.getColumn("tutor_name")?.getFilterValue() as string) ?? ""
            }
            onChange={(event) =>
              table.getColumn("tutor_name")?.setFilterValue(event.target.value)
            }
            className="max-w-sm bg-white"
          />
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
            placeholder="Filter by student name..."
            value={
              (table.getColumn("student_name")?.getFilterValue() as string) ??
              ""
            }
            onChange={(event) =>
              table
                .getColumn("student_name")
                ?.setFilterValue(event.target.value)
            }
            className="max-w-sm bg-white"
          />
          <Select
            value={
              (table.getColumn("dateRange")?.getFilterValue() as string) ??
              "all"
            }
            onValueChange={(value) =>
              table
                .getColumn("dateRange")
                ?.setFilterValue(value === "all" ? "" : value)
            }
          >
            <SelectTrigger className="w-[220px] bg-white">
              <SelectValue placeholder="Filter by date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Dates</SelectItem>
              <SelectItem value="last7">Last 7 days</SelectItem>
              <SelectItem value="last30">Last 30 days</SelectItem>
              <SelectItem value="thisMonth">This month</SelectItem>
              <SelectItem value="lastMonth">Last month</SelectItem>
              <SelectItem value="month-01">January</SelectItem>
              <SelectItem value="month-02">February</SelectItem>
              <SelectItem value="month-03">March</SelectItem>
              <SelectItem value="month-04">April</SelectItem>
              <SelectItem value="month-05">May</SelectItem>
              <SelectItem value="month-06">June</SelectItem>
              <SelectItem value="month-07">July</SelectItem>
              <SelectItem value="month-08">August</SelectItem>
              <SelectItem value="month-09">September</SelectItem>
              <SelectItem value="month-10">October</SelectItem>
              <SelectItem value="month-11">November</SelectItem>
              <SelectItem value="month-12">December</SelectItem>
            </SelectContent>
          </Select>
        </div>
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
        Showing {table.getFilteredRowModel().rows.length} lesson(s)
      </div>
    </div>
  );
}
