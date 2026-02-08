"use client";

import { ColumnDef } from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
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

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Tutors = {
  id: string;
  subjectLabels: Array<{
    id: string;
    label: string;
    color: string;
    grade: number | null;
  }>;
  status: "applying" | "tutoring";
  varsityTitle: string;
  degreeTitle: string;
  tutor_name: string;
};

export const tutorColumns: ColumnDef<Tutors>[] = [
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
    accessorKey: "degreeTitle",
    header: "Degree",
  },
  {
    accessorKey: "tutor_name",
    header: "Tutor Name",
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
          {subjects.subjectLabels.map((subject, index) => {
            return (
              <p key={index} className={subject.color}>
                {subject.label} - {subject.grade}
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
    accessorKey: "varsityTitle",
    header: "Varsity",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const tutor = row.original;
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
                router.push(`/admin/tutors/${tutor.id}`);
              }}
            >
              View tutor details
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
