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
import React, { useEffect, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { deleteClass } from "@/actions/delete-class";
import PayTutorButton from "@/components/admin/PayTutorButton";
import RemoveStudentsButton from "@/components/admin/RemoveStudentsButton";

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

    const class_ids = rowData.map((classes) => {
      return (classes as { id: string }).id;
    });
    // create alert dialogue to confirm the action
    startTransition(async () => {
      deleteClass(class_ids).then(async (data) => {
        if (data.success === true) {
          toast({
            description: "Successfully deleted the class(s)",
          });
        } else {
          toast({ variant: "destructive", description: String(data.error) });
        }
      });
    });
  }

  return (
    <div className="rounded-md border">
      {table.getFilteredSelectedRowModel().rows.length > 0 && (
        <div className="flex space-x-2">
          <Button disabled={isPending} onClick={approve} variant="destructive">
            Delete
          </Button>
        </div>
      )}
      {table.getFilteredSelectedRowModel().rows.length === 1 && (
        <div className="flex space-x-2">
          <PayTutorButton
            ID={
              (
                table.getFilteredSelectedRowModel().rows[0].original as {
                  tutor_id: string;
                }
              ).tutor_id
            }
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
          <RemoveStudentsButton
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
