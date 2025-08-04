"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type lessons = {
  id: string;
  lesson_date: Date;
  student: string;
  subject: string;
};

export const lessonsColumns: ColumnDef<lessons>[] = [
  {
    accessorKey: "lesson_date",
    header: "Date",
  },
  {
    accessorKey: "student_name",
    header: "Student",
  },
  {
    accessorKey: "subjectLable",
    header: "Subject",
  },
];
