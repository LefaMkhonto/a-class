"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";

export type lessons = {
  id: string;
  tutor_name: string;
  subjectLable: string;
  grade: number;
  student_name: string;
  lesson_date: Date;
};

const parseLessonDate = (value: unknown): Date | null => {
  if (!value) return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  const raw = String(value).trim();
  if (!raw) return null;
  const direct = new Date(raw);
  if (!Number.isNaN(direct.getTime())) return direct;
  return null;
};

const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const lessonsColumns: ColumnDef<lessons>[] = [
  {
    accessorKey: "lesson_date",
    header: "Date",
    cell: ({ row }) => {
      const dateDisplay = (row.original as any).lesson_date_display;
      return dateDisplay || "N/A";
    },
  },
  {
    accessorKey: "tutor_name",
    header: "Tutor",
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue) return true;
      const value = (row.getValue(columnId) as string) ?? "";
      return value.toLowerCase().includes(String(filterValue).toLowerCase());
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
    header: "Date Range",
    id: "dateRange",
    cell: () => null,
    enableHiding: false,
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue) return true;
      const rowDateRaw = (row.original as any).lesson_date;
      const rowDateParsed = parseLessonDate(rowDateRaw);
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
