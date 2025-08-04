"use client";

import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type paidTutor = {
  id: string;
  date: Date;
  tutor_name: string;
  completed_lessons: number;
  subjectLabel: string;
  amount: number;
  grade: number;
};

export const paidTutorColumns: ColumnDef<paidTutor>[] = [
  {
    accessorKey: "date",
    header: "Payment Date",
  },
  {
    accessorKey: "tutor_name",
    header: "Tutor",
  },
  {
    accessorKey: "completed_lessons",
    header: "Completed Lessons",
  },
  {
    accessorKey: "subjectTitle",
    header: "Subject",
  },
  {
    accessorKey: "grade",
    header: "Grade",
  },
  {
    accessorKey: "amount",
    header: "Amount",
  },
];
