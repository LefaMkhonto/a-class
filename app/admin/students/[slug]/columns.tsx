"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Classes = {
  id: string;
  status: string;
  subject_label: string;
  grade: number;
  tutor_name: string;
  membership: {
    number_of_lessons_booked: number;
    number_of_lessons_comp: number;
  };
};

export const classesColumns: ColumnDef<Classes>[] = [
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
    accessorKey: "tutor_name",
    header: "Tutor",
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
