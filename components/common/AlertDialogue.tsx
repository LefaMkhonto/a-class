import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CustomSkeleton } from "../custom/CustomSkeleton";

type AlertDialogProps = {
  open: boolean;
  loading: boolean;
  children: React.ReactNode;
};

export default function AlertDialogue({
  open,
  loading,
  children,
}: AlertDialogProps) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent className="max-w-[600px]">
        {loading && (
          <>
            <AlertDialogTitle className="sr-only">Loading...</AlertDialogTitle>
            <CustomSkeleton />
          </>
        )}
        {!loading && children}
      </AlertDialogContent>
    </AlertDialog>
  );
}
