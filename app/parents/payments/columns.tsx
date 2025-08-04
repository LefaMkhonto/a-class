"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type classes = {
  id: string;
  status: string;
  subjectLable: string;
  grade: number;
  no_lessons_booked: number;
  no_lessons_comp: number;
};

export const classesColumns: ColumnDef<classes>[] = [
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "subject_label",
    header: "Subject",
  },
  {
    accessorKey: "grade",
    header: "Grade",
  },
  {
    accessorKey: "student_name",
    header: "Students",
  },
  {
    accessorKey: "membership.number_of_lessons_booked",
    header: "No. of Lessons Booked",
  },
  {
    accessorKey: "membership.number_of_lessons_comp",
    header: "No. of Lessons Completed",
  },
];
