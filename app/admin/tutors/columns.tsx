"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Students = {
  id: string;
  subjects: string[];
  status: "applying" | "awaiting payment" | "paid" | "cancelled lessons";
  school: string;
  student_name: string;
};
export type RecievedPay = {
  id: string;
  user_name: string;
  email: string;
  date: Date;
  student_name: string;
  tutor: string;
  no_lessons: number;
  amount: number;
};

export const studentColumns: ColumnDef<Students>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "subjects",
    header: "Subject(s)",
  },
  {
    accessorKey: "student_name",
    header: "Student Name",
  },
];

export const RecievedPayColumns: ColumnDef<RecievedPay>[] = [
  {
    accessorKey: "user_name",
    header: "User Name",
  },
  {
    accessorKey: "date",
    header: "Date",
  },
  {
    accessorKey: "student_name",
    header: "Student Name",
  },
  {
    accessorKey: "tutor",
    header: "Tutor",
  },
  {
    accessorKey: "no_lessons",
    header: "No. of Lessons",
  },
  {
    accessorKey: "amount",
    header: "Amount",
  },
];
