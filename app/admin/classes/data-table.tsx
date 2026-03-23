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
import React, { useTransition, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import RemoveStudentsButton from "@/components/admin/RemoveStudentsButton";
import CustomAlertDialog from "@/components/custom/CustomAlertDialogue";
import {
  payTutorCheckout,
  getPaymentPreview,
} from "@/actions/pay-multiple-tutors";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

interface PaymentDetail {
  classID: string;
  tutorName: string;
  subject: string;
  grade: number;
  hoursConfirmed: number;
  totalPayoutAmount: number;
  tutorHourlyRate: number;
  tutorId: string;
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [isPending, startTransition] = useTransition();
  const [rowSelection, setRowSelection] = React.useState({});
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetail[]>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({
      hasCompletedLessons: false,
    });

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

  const { toast } = useToast();

  async function removeClasses() {
    const selectedRows = table.getFilteredSelectedRowModel().rows;
    const rowData = selectedRows.map((row) => row.original);

    const class_ids = rowData.map((classes) => {
      return (classes as { id: string }).id;
    });

    startTransition(async () => {
      deleteClass(class_ids).then(async (data) => {
        if (data.success === true) {
          toast({
            description: "Successfully deleted the class(s)",
          });
          setTimeout(() => window.location.reload(), 1500);
        } else {
          toast({ variant: "destructive", description: String(data.error) });
        }
      });
    });
  }

  async function handlePayTutorsClick() {
    const selectedRows = table.getFilteredSelectedRowModel().rows;
    const rowData = selectedRows.map((row) => row.original);

    const classIds = rowData.map((c) => (c as { id: string }).id);

    if (classIds.length === 0) {
      toast({
        variant: "destructive",
        description: "Please select at least one class.",
      });
      return;
    }

    setLoading(true);
    setOpen(true);

    // Get payment preview - let server validate which classes have payments
    const preview = await getPaymentPreview(classIds);

    if (preview.error) {
      toast({
        variant: "destructive",
        description: preview.error,
      });
      setOpen(false);
      setLoading(false);
      return;
    }

    if (!preview.paymentDetails || preview.paymentDetails.length === 0) {
      const errorMessage =
        preview.errors && preview.errors.length > 0
          ? `Unable to process payments:\n${preview.errors.join("\n")}`
          : "No selected classes have confirmed hours pending payment.";

      toast({
        variant: "destructive",
        description: errorMessage,
      });
      setOpen(false);
      setLoading(false);
      return;
    }

    setPaymentDetails(preview.paymentDetails);
    setLoading(false);
  }

  async function confirmPayment() {
    setLoading(true);

    const classIds = paymentDetails.map((detail) => detail.classID);
    const tutorIds = paymentDetails.map((detail) => detail.tutorId);
    const payoutAmounts = paymentDetails.map(
      (detail) => detail.totalPayoutAmount,
    );

    startTransition(async () => {
      const result = await payTutorCheckout({
        classIds,
        tutorIds,
        payoutAmounts,
      });

      if (result.success && result.checkoutLink) {
        toast({
          description: "Redirecting to TradeSafe checkout...",
        });
        window.location.href = result.checkoutLink;
        return;
      }

      toast({
        variant: "destructive",
        description: result.error || "Failed to process payouts",
      });
      setLoading(false);
    });
  }

  const closeDialog = () => {
    if (!loading) {
      setOpen(false);
      setPaymentDetails([]);
    }
  };

  const totalAmount = paymentDetails.reduce(
    (sum, detail) => sum + detail.totalPayoutAmount,
    0,
  );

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
          <Select
            value={
              (table
                .getColumn("hasCompletedLessons")
                ?.getFilterValue() as string) ?? "all"
            }
            onValueChange={(value) =>
              table
                .getColumn("hasCompletedLessons")
                ?.setFilterValue(value === "all" ? "" : value)
            }
          >
            <SelectTrigger className="w-[200px] bg-white">
              <SelectValue placeholder="Filter by lessons" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Classes</SelectItem>
              <SelectItem value="hasLessons">Has Completed Lessons</SelectItem>
              <SelectItem value="noLessons">No Completed Lessons</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {(table.getFilteredSelectedRowModel().rows.length > 0 ||
          table.getFilteredSelectedRowModel().rows.length === 1) && (
          <div className="flex flex-wrap items-center gap-2">
            {table.getFilteredSelectedRowModel().rows.length > 0 && (
              <>
                <Button
                  disabled={isPending}
                  onClick={removeClasses}
                  variant="destructive"
                >
                  Delete Classes
                </Button>
                <Button
                  disabled={isPending}
                  onClick={handlePayTutorsClick}
                  className="bg-green-900 hover:bg-green-700 text-white"
                >
                  Pay Tutors
                </Button>
              </>
            )}
            {table.getFilteredSelectedRowModel().rows.length === 1 && (
              <RemoveStudentsButton
                classID={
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

      {/* Payment Confirmation Dialog */}
      <CustomAlertDialog open={open} onClose={closeDialog} loading={loading}>
        <div className="w-full">
          <h2 className="text-xl font-semibold mb-4">Confirm Tutor Payments</h2>

          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-4">
            <p className="text-sm text-yellow-800 font-medium mb-3">
              ⚠️ Please review the following payments:
            </p>

            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {paymentDetails.map((detail) => (
                <div
                  key={detail.classID}
                  className="bg-white border border-slate-200 rounded p-3"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-slate-800">
                        {detail.tutorName}
                      </p>
                      <p className="text-sm text-slate-600">
                        {detail.subject} - Grade {detail.grade}
                      </p>
                    </div>
                    <span className="text-green-600 font-semibold">
                      {detail.totalPayoutAmount.toLocaleString("en-ZA", {
                        style: "currency",
                        currency: "ZAR",
                      })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {detail.hoursConfirmed} hour
                    {detail.hoursConfirmed !== 1 ? "s" : ""} × R
                    {detail.tutorHourlyRate}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-yellow-300">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-800">
                  Total Amount:
                </span>
                <span className="text-lg font-bold text-green-600">
                  {totalAmount.toLocaleString("en-ZA", {
                    style: "currency",
                    currency: "ZAR",
                  })}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Funds will be transferred via TradeSafe
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={confirmPayment}
              className="rounded-sm bg-green-600 hover:bg-green-700 w-full p-2 text-white font-medium"
              disabled={isPending || paymentDetails.length === 0}
            >
              Confirm & Pay {paymentDetails.length} Tutor
              {paymentDetails.length !== 1 ? "s" : ""}
            </button>
            <button
              onClick={closeDialog}
              className="w-full ring-1 ring-slate-300 text-black rounded-sm hover:bg-slate-50 p-2"
              disabled={isPending}
            >
              Cancel
            </button>
          </div>
        </div>
      </CustomAlertDialog>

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
