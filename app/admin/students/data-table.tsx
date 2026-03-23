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
  VisibilityState,
} from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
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
import React, { useEffect, useTransition, useState } from "react";
import AddToClass from "@/components/admin/AddToClassButton";
import ApproveStudentDialog from "@/components/admin/ApproveStudentDialog";
import { useToast } from "@/hooks/use-toast";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [isPending] = useTransition();
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({
      legendStatus: false,
    });
  const [approveDialogOpen, setApproveDialogOpen] = useState(false);
  const [studentsToApprove, setStudentsToApprove] = useState<any[]>([]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      rowSelection,
      columnFilters,
      columnVisibility,
    },
  });

  useEffect(() => {
    async function fetchSelectedTables() {
      try {
        const selectedRows = table.getFilteredSelectedRowModel().rows;
        console.log(
          "Selected rows:",
          selectedRows.map((row) => row.original),
        );
      } catch (error) {
        console.error("Can't get the row model", error);
      }
    }
    fetchSelectedTables();
  }, [rowSelection, table]);

  const { toast } = useToast();

  async function approve() {
    const selectedRows = table.getFilteredSelectedRowModel().rows;
    const rowData = selectedRows.map((row) => row.original);

    const isApplying = rowData.some(
      (row) => (row as { status: string }).status === "applying",
    );

    if (isApplying === true) {
      setStudentsToApprove(rowData);
      setApproveDialogOpen(true);
    } else {
      toast({
        variant: "destructive",
        description: "You cannot approve students you have already approved",
      });
    }
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-lg">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex flex-wrap gap-4 mb-4">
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
              (table.getColumn("status")?.getFilterValue() as string) ?? "all"
            }
            onValueChange={(value) =>
              table
                .getColumn("status")
                ?.setFilterValue(value === "all" ? "" : value)
            }
          >
            <SelectTrigger className="w-[180px] bg-white">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="applying">Applying</SelectItem>
              <SelectItem value="enrolled">Enrolled</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={
              (table.getColumn("legendStatus")?.getFilterValue() as string) ??
              "all"
            }
            onValueChange={(value) =>
              table
                .getColumn("legendStatus")
                ?.setFilterValue(value === "all" ? "" : value)
            }
          >
            <SelectTrigger className="w-[200px] bg-white">
              <SelectValue placeholder="Filter by legend status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Legend Status</SelectItem>
              <SelectItem value="text-black">Still applying</SelectItem>
              <SelectItem value="text-red-500">
                Approved, not assigned
              </SelectItem>
              <SelectItem value="text-blue-500">Assigned, not paid</SelectItem>
              <SelectItem value="text-green-500">
                Assigned to a class
              </SelectItem>
            </SelectContent>
          </Select>
          <Input
            placeholder="Filter by subject..."
            value={
              (table.getColumn("subjects")?.getFilterValue() as string) ?? ""
            }
            onChange={(event) =>
              table.getColumn("subjects")?.setFilterValue(event.target.value)
            }
            className="max-w-sm bg-white"
          />
          <Input
            placeholder="Filter by school..."
            value={
              (table.getColumn("school")?.getFilterValue() as string) ?? ""
            }
            onChange={(event) =>
              table.getColumn("school")?.setFilterValue(event.target.value)
            }
            className="max-w-sm bg-white"
          />
          <Select
            value={
              (table.getColumn("special_case")?.getFilterValue() as string) ??
              "all"
            }
            onValueChange={(value) =>
              table
                .getColumn("special_case")
                ?.setFilterValue(value === "all" ? "" : value)
            }
          >
            <SelectTrigger className="w-[180px] bg-white">
              <SelectValue placeholder="Filter by lesson type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Lesson Types</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="in-person">In-person</SelectItem>
              <SelectItem value="one-on-one">One-on-one</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {(table.getFilteredSelectedRowModel().rows.length > 0 ||
          table.getFilteredSelectedRowModel().rows.length === 1) && (
          <div className="flex flex-wrap items-center gap-2">
            {table.getFilteredSelectedRowModel().rows.length > 0 && (
              <Button
                className="bg-green-900 hover:bg-green-700 text-white"
                disabled={isPending}
                onClick={approve}
              >
                Approve Selected
              </Button>
            )}
            {table.getFilteredSelectedRowModel().rows.length === 1 && (
              <AddToClass
                ID={
                  (
                    table.getFilteredSelectedRowModel().rows[0].original as {
                      id: string;
                    }
                  ).id
                }
              />
            )}
          </div>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3 md:gap-4 px-4 py-3 bg-gray-50 border-b border-gray-200">
        <span className="text-sm font-semibold text-gray-700">
          Status Legend:
        </span>
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded bg-black inline-block" />
          <span className="text-xs md:text-sm text-gray-700">
            Still applying
          </span>
        </span>
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded bg-red-500 inline-block" />
          <span className="text-xs md:text-sm text-gray-700">
            Approved, not assigned
          </span>
        </span>
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded bg-blue-500 inline-block" />
          <span className="text-xs md:text-sm text-gray-700">
            Assigned, not paid
          </span>
        </span>
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded bg-green-500 inline-block" />
          <span className="text-xs md:text-sm text-gray-700">
            Assigned to a class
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

      <ApproveStudentDialog
        students={studentsToApprove}
        open={approveDialogOpen}
        onClose={() => setApproveDialogOpen(false)}
      />
    </div>
  );
}
