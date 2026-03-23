"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";

function getSpecialCaseBadgeStyle(specialCase: string) {
  switch (specialCase) {
    case "in-person":
      return "bg-purple-100 text-purple-800";
    case "one-on-one":
      return "bg-blue-100 text-blue-800";
    case "normal":
    case "":
    default:
      return "bg-gray-100 text-gray-800";
  }
}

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
  special_case: string;
};

function ActionsCell({ student }: { student: Students }) {
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => {
            router.push(`/admin/students/${student.id}`);
          }}
        >
          View student details
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const studentColumns: ColumnDef<Students>[] = [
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
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "student_name",
    header: "Student Name",
  },
  {
    header: "Legend Status",
    id: "legendStatus",
    cell: () => null, // Hidden column, only used for filtering
    enableHiding: false,
    filterFn: (row, columnId, filterValue) => {
      const subjects = row.original.subjectLabels;

      // If no filter value, show all
      if (!filterValue) return true;

      // Check if any subject has the specified color
      return subjects.some((subject: any) => subject.color === filterValue);
    },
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
    filterFn: (row, columnId, filterValue) => {
      const subjects = row.original.subjectLabels;

      // If no filter value, show all
      if (!filterValue) return true;

      // Filter by subject name only
      return subjects.some((subject: any) =>
        subject.label?.toLowerCase().includes(filterValue.toLowerCase()),
      );
    },
  },
  {
    accessorKey: "school",
    header: "School",
  },
  {
    accessorKey: "special_case",
    header: "Lesson Type",
    cell: ({ row }) => {
      const specialCase = row.original.special_case || "normal";
      const displayName =
        specialCase === "" || specialCase === "normal"
          ? "Normal"
          : specialCase.replace("-", " ").charAt(0).toUpperCase() +
            specialCase.replace("-", " ").slice(1);

      return (
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${getSpecialCaseBadgeStyle(specialCase)}`}
        >
          {displayName}
        </span>
      );
    },
    filterFn: (row, columnId, filterValue) => {
      if (!filterValue) return true;
      const specialCase = row.original.special_case || "";
      return specialCase === filterValue;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const student = row.original;
      return <ActionsCell student={student} />;
    },
  },
];
