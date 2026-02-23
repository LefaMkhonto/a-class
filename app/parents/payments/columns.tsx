"use client";

import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type classes = {
  id: string;
  status: string;
  subjectLable: string;
  grade: number;
  number_of_hours_booked: number;
  number_of_hours_completed: number;
  special_case?: string;
  price_per_hour?: number;
};

const parsePaymentDate = (value: unknown): Date | null => {
  if (!value) return null;

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  const raw = String(value).trim();
  if (!raw) return null;

  const direct = new Date(raw);
  if (!Number.isNaN(direct.getTime())) return direct;

  const match = raw.split(/[\/\-]/).map((part) => part.trim());
  if (match.length === 3) {
    const [first, second, third] = match;
    if (first.length === 4) {
      const year = Number(first);
      const month = Number(second) - 1;
      const day = Number(third);
      const parsed = new Date(year, month, day);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
    }

    const day = Number(first);
    const month = Number(second) - 1;
    const year = Number(third);
    const parsed = new Date(year, month, day);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  return null;
};

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const classesColumns: ColumnDef<classes>[] = [
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => {
      const dateDisplay = (row.original as any).date_display;
      return dateDisplay || "N/A";
    },
  },
  {
    accessorKey: "subjectLable",
    header: "Subject",
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue) return true;
      const value = (row.getValue(columnId) as string) ?? "";
      return value.toLowerCase().includes(String(filterValue).toLowerCase());
    },
  },
  {
    accessorKey: "grade",
    header: "Grade",
  },
  {
    accessorKey: "student_name",
    header: "Students",
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue) return true;
      const value = (row.getValue(columnId) as string) ?? "";
      return value.toLowerCase().includes(String(filterValue).toLowerCase());
    },
  },
  {
    accessorKey: "number_of_hours_booked",
    header: "Hours Booked",
  },
  {
    accessorKey: "amount",
    header: "Amount (ZAR)",
    cell: ({ row }) => {
      const amount = row.getValue("amount") as number;
      return amount ? `R${amount.toFixed(2)}` : "R0.00";
    },
  },
  {
    accessorKey: "price_per_hour",
    header: "Hourly Rate (R)",
    cell: ({ row }) => {
      const price = (row.getValue("price_per_hour") as number) ?? 0;
      return `R${price.toFixed(2)}/hr`;
    },
  },
  {
    accessorKey: "special_case",
    header: "Special Case",
    cell: ({ row }) => {
      const value = (row.getValue("special_case") as string) ?? "";
      return value ? value : "Standard";
    },
  },
  {
    header: "Date Range",
    id: "dateRange",
    cell: () => null,
    enableHiding: false,
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue) return true;

      const rowDateRaw = (row.original as any).date;
      const rowDateParsed = parsePaymentDate(rowDateRaw);
      if (!rowDateParsed) return true;

      const now = new Date();
      const todayStart = startOfDay(now);
      const rowDate = startOfDay(rowDateParsed);

      if (filterValue === "last7") {
        const start = new Date(todayStart);
        start.setDate(start.getDate() - 6);
        return rowDate >= start && rowDate <= todayStart;
      }

      if (filterValue === "last30") {
        const start = new Date(todayStart);
        start.setDate(start.getDate() - 29);
        return rowDate >= start && rowDate <= todayStart;
      }

      if (filterValue === "thisMonth") {
        const start = new Date(now.getFullYear(), now.getMonth(), 1);
        const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        return rowDate >= startOfDay(start) && rowDate <= startOfDay(end);
      }

      if (filterValue === "lastMonth") {
        const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const end = new Date(now.getFullYear(), now.getMonth(), 0);
        return rowDate >= startOfDay(start) && rowDate <= startOfDay(end);
      }

      if (String(filterValue).startsWith("month-")) {
        const monthIndex = Number(String(filterValue).split("-")[1]) - 1;
        if (Number.isNaN(monthIndex)) return true;
        return rowDateParsed.getMonth() === monthIndex;
      }

      return true;
    },
  },
];
