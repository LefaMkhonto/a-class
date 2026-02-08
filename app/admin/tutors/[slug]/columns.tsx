"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type classes = {
  id: string;
  subjectLable: string;
  grade: number;
  completed_lessons: number;
  student_names: Array<{ id: string; name: string; color: string }>;
};

export const classesColumns: ColumnDef<classes>[] = [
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
    header: "No. Completed Lessons",
  },
  {
    header: "Student Names",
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
