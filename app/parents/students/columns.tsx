"use client";

import { ColumnDef } from "@tanstack/react-table";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Students = {
  user: any;
  id: string;
  subjectLabels: Array<{
    id: string;
    label: string;
    color: string;
    grade: number | null;
  }>;

  status: "applying" | "enrolled";
  school: string;
  student_name: string;
};

export const studentColumns: ColumnDef<Students>[] = [
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "student_name",
    header: "Student Name",
  },
  {
    header: "Subject(s)",
    id: "subjects",
    cell: ({ row }) => {
      const subjects = row.original;

      return (
        <div>
          {subjects.subjectLabels.map((subject) => {
            return (
              <p key={subject.id} className={subject.color}>
                {subject.label}{" "}
                {subject.grade ? `- Grade ${subject.grade}` : ""}
              </p>
            );
          })}
        </div>
      );
    },
  },
  {
    accessorKey: "school",
    header: "School",
  },
];
