"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type classes = {
  id: string;
  tutor_name: string;
  subjectLable: string;
  grade: number;
  completed_lessons: number;
  student_names: Array<{ id: string; name: string; color: string }>;
  tutor_id: string;
};

export const classesColumns: ColumnDef<classes>[] = [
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
    accessorKey: "completed_lessons",
    header: "No. Lessons",
  },
  {
    header: "student_names",
    id: "students",
    cell: ({ row }) => {
      const students = row.original;

      return (
        <div>
          {students.student_names.map((student) => {
            return (
              <p key={student.id} className={student.color}>
                {student.name}
              </p>
            );
          })}
        </div>
      );
    },
  },
];
