"use client";

import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type RecievedPay = {
  id: string;
  payment_date: Date;
  student_name: string;
  tutor: string;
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
    accessorKey: "payment_date",
    header: "Payment Date",
  },
  {
    accessorKey: "tutor_name",
    header: "Tutor",
  },
  {
    accessorKey: "number_of_lessons_booked",
    header: "No. of Lessons",
  },
  {
    accessorKey: "subject",
    header: "Subject",
  },
  {
    accessorKey: "amount",
    header: "Amount",
  },
];
