"use client";

import { useState, useTransition } from "react";
import { Students } from "@/app/admin/students/columns";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { approveStudent } from "@/actions/approve-student";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ApproveStudentDialogProps {
  students: Students[];
  open: boolean;
  onClose: () => void;
}

export default function ApproveStudentDialog({
  students,
  open,
  onClose,
}: ApproveStudentDialogProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [specialCases, setSpecialCases] = useState<{
    [key: string]: string;
  }>({});

  const handleSpecialCaseChange = (studentId: string, value: string) => {
    setSpecialCases((prev) => ({
      ...prev,
      [studentId]: value,
    }));
  };

  const handleApprove = () => {
    const approvalData = students.map((student) => ({
      id: student.id,
      special_case: specialCases[student.id] || "", // Default to empty string (normal) if not set
    }));

    startTransition(async () => {
      approveStudent(approvalData).then(async (data) => {
        if (data.success === true) {
          toast({
            description: "Accepted student application(s)",
          });
          onClose();
          setTimeout(() => window.location.reload(), 2000);
        } else {
          toast({
            variant: "destructive",
            description: "Error occurred while approving students",
          });
        }
      });
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Approve Students & Set Lesson Type</DialogTitle>
          <DialogDescription>
            Select the lesson type for each student before approval. You can
            change this later when assigning them to classes.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-96 pr-4">
          <div className="space-y-4">
            {students.map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    {student.student_name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {student.subjectLabels.map((s) => s.label).join(", ")}
                  </p>
                </div>

                <select
                  value={specialCases[student.id] || ""}
                  onChange={(e) =>
                    handleSpecialCaseChange(student.id, e.target.value)
                  }
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white"
                  disabled={isPending}
                >
                  <option value="normal">Normal</option>
                  <option value="in-person">In-person</option>
                  <option value="one-on-one">One-on-one</option>
                </select>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="flex gap-2 justify-end mt-6">
          <Button variant="outline" onClick={onClose} disabled={isPending}>
            Cancel
          </Button>
          <Button
            className="bg-green-900 hover:bg-green-700 text-white"
            onClick={handleApprove}
            disabled={isPending}
          >
            {isPending ? "Approving..." : "Approve Selected"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
