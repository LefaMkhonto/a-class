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

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Tutors = {
  id: string;
  subjectLabels: Array<{ id: string; label: string; color: string }>;
  status: "applying" | "awaiting payment" | "paid" | "cancelled lessons";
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
    header: "Subject(s)",
    id: "subjects",
    cell: ({ row }) => {
      const subjects = row.original;

      return (
        <div>
          {subjects.subjectLabels.map((subject, index) => {
            return (
              <p key={index} className={subject.color}>
                {subject.label}
              </p>
            );
          })}
        </div>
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
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(tutor.id)}
            >
              Copy tutor ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View tutor profile</DropdownMenuItem>
            <DropdownMenuItem>View tutor details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
