"use client";

import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type RecievedPay = {
  id: string;
  date: Date;
  student_name: string;
  grade: number;
  number_of_lessons_booked: number;
  subject: string;
  amount: number;
};

export const RecievedPayColumns: ColumnDef<RecievedPay>[] = [
  {
    accessorKey: "student_name",
    header: "Student",
  },
  {
    accessorKey: "date",
    header: "Payment Date",
  },
  {
    accessorKey: "number_of_lessons_booked",
    header: "No. of Lessons",
  },
  {
    accessorKey: "subjectLable",
    header: "Subject",
  },
  {
    accessorKey: "amount",
    header: "Amount",
  },
  {
    accessorKey: "grade",
    header: "Grade",
  },
];
