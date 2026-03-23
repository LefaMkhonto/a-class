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
  special_case?: string;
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
    filterFn: (row, columnId, filterValue) => {
      const grade = row.original.grade;

      if (!filterValue) return true;

      // Convert both to strings and compare
      return grade.toString().includes(filterValue.toString());
    },
  },
  {
    accessorKey: "hours_completed",
    header: "No. Hours",
  },
  {
    accessorKey: "special_case",
    header: "Special Case",
    cell: ({ row }) => {
      const specialCase = row.original.special_case;
      return (
        <div className="text-sm">
          {specialCase || <span className="text-gray-400">Standard</span>}
        </div>
      );
    },
    filterFn: (row, columnId, filterValue) => {
      const specialCase = row.original.special_case || "";
      
      if (!filterValue) return true;
      
      return specialCase.toLowerCase().includes(filterValue.toLowerCase());
    },
  },
  {
    header: "Has Completed Lessons",
    id: "hasCompletedLessons",
    cell: () => null,
    enableHiding: false,
    filterFn: (row, columnId, filterValue) => {
      const completedLessons = row.original.completed_lessons;

      if (!filterValue) return true;

      if (filterValue === "hasLessons") {
        return completedLessons > 0;
      } else if (filterValue === "noLessons") {
        return completedLessons === 0;
      }

      return true;
    },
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
    filterFn: (row, columnId, filterValue) => {
      const students = row.original.student_names;

      if (!filterValue) return true;

      return students.some((student: any) =>
        student.name?.toLowerCase().includes(filterValue.toLowerCase()),
      );
    },
  },
];
