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
import React, { useEffect, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { approveTutor } from "@/actions/approve-tutor";
import CreateClassButton from "@/components/admin/CreateClassButton";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [isPending, startTransition] = useTransition();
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

  useEffect(() => {
    fetchSelectedTables();
  }, [rowSelection]);

  const { toast } = useToast();
  async function fetchSelectedTables() {
    try {
      const selectedRows = table.getFilteredSelectedRowModel().rows;
      console.log(
        "Selected rows:",
        selectedRows.map((row) => row.original)
      );
    } catch (error) {
      console.error("Can't get the row model", error);
    }
  }

  async function approve() {
    const selectedRows = table.getFilteredSelectedRowModel().rows;
    const rowData = selectedRows.map((row) => row.original);

    const isApplying = rowData.some(
      (row) => (row as { status: string }).status === "applying"
    );
    const student_ids = rowData.map((student) => {
      return (student as { id: string }).id;
    });

    if (isApplying === true) {
      startTransition(async () => {
        approveTutor(student_ids).then(async (data) => {
          if (data.success === true) {
            toast({
              description: "Accepted tutoring application",
            });
          } else {
            toast({ variant: "destructive", description: "Error occured" });
          }
        });
      });
    } else {
      toast({
        variant: "destructive",
        description: "You cannot approve students you have already approved",
      });
    }
  }

  return (
    <div className="rounded-md border">
      {table.getFilteredSelectedRowModel().rows.length > 0 && (
        <div className="flex space-x-2">
          <Button variant="outline" disabled={isPending} onClick={approve}>
            Approve
          </Button>
        </div>
      )}
      {table.getFilteredSelectedRowModel().rows.length === 1 && (
        <div className="flex space-x-2">
          <CreateClassButton
            ID={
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
          <span className="w-4 h-4 rounded bg-black inline-block" />
          <span className="text-sm">Still applying</span>
        </span>
        <span className="flex items-center space-x-1">
          <span className="w-4 h-4 rounded bg-red-500 inline-block" />
          <span className="text-sm">Approved, not assigned</span>
        </span>
        <span className="flex items-center space-x-1">
          <span className="w-4 h-4 rounded bg-blue-500 inline-block" />
          <span className="text-sm">Assigned, no students</span>
        </span>
        <span className="flex items-center space-x-1">
          <span className="w-4 h-4 rounded bg-green-500 inline-block" />
          <span className="text-sm">Assigned with students</span>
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
      <div className="flex-1 text-sm text-muted-foreground">
        {table.getFilteredSelectedRowModel().rows.length} of{" "}
        {table.getFilteredRowModel().rows.length} row(s) selected.
      </div>
    </div>
  );
}
