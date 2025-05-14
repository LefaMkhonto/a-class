"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type lessons = {
  id: string;
  tutor_name: string;
  subjectLable: string;
  grade: number;
  student_name: string;
  lesson_date: Date;
};

export const lessonsColumns: ColumnDef<lessons>[] = [
  {
    accessorKey: "lesson_date",
    header: "Tutor",
  },
  {
    accessorKey: "tutor_name",
    header: "Tutor",
  },
  {
    accessorKey: "subjectLable",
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
];
