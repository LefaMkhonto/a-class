"use client";

import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import AlertDialogue from "@/components/common/AlertDialogue";
import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { Check, ChevronsUpDown } from "lucide-react";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { sendLinkSchema } from "@/validation/send-link";
import CustomAlertDialog from "../custom/CustomAlertDialogue";
import { FormError } from "../custom/customFormError";
import { FormSuccess } from "../custom/customFormSuccess";
import { sendLink } from "@/actions/send-link";
import { Checkbox } from "../ui/checkbox";

interface sendLinkProps {
  classID: string;
}

export default function SendLink({ classID }: sendLinkProps) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [showSubmit, setShowSubmit] = useState(true);
  const [students, setStudents] = useState<any>([]);
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [fetchingStudents, setFetchingStudents] = useState(true);

  const form = useForm<z.infer<typeof sendLinkSchema>>({
    defaultValues: {
      Link: "",
      Students: [],
    },
    resolver: zodResolver(sendLinkSchema),
  });

  //getting classs from database
  useEffect(() => {
    async function fetchData() {
      try {
        const classRes = await fetch(
          `${baseUrl}/api/database/tutors/getStudents?class_id=${classID}`
        );
        const classData = await classRes.json();

        if (classData.success != true) {
          console.error("Error:", classData.error);
        }
        setStudents(classData.data);
      } catch (error) {
        console.error("Error fetching records:", error);
      }
    }
    fetchData();
    setFetchingStudents(false);
  }, []);

  const router = useRouter();

  async function onSubmit(values: z.infer<typeof sendLinkSchema>) {
    console.log("submit button clicked");
    setLoading(true);
    const sumbmittedValues = {
      ...values,
      classID: classID,
    };
    startTransition(async () => {
      setError("");
      setSuccess("");
      sendLink(sumbmittedValues).then(async (data) => {
        setError(data.error);

        if (data.success === true) {
          setSuccess("Successfully added student to class");
          setLoading(false);
          setShowSubmit(false);
          setTimeout(() => {
            router.refresh();
          }, 3000);
        }
        setLoading(false);
      });
    });
  }

  const handleClickRed = async () => {
    setOpen(false);
    setLoading(true);
  };

  const openDialog = () => {
    setLoading(false);
    setOpen(true);
  };

  const closeDialog = () => {
    if (!loading) {
      setOpen(false);
      setLoading(true);
      setShowSubmit(true);
    }
  };

  return (
    <div>
      <div
        className="flex cursor-pointer !important items-center ring-1 ring-black space-x-3 sm:space-x-4 rounded-sm p-2 px-4 my-2"
        onClick={openDialog}
      >
        <p className="text-slate-400 text-sm">Send link for lesson</p>
      </div>
      <div className="flex ">
        <CustomAlertDialog open={open} onClose={closeDialog} loading={loading}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="w-full">
                <FormField
                  control={form.control}
                  name="Link"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lesson Link</FormLabel>
                      <FormControl>
                        <div className="flex space-x-2">
                          <Input
                            disabled={isPending}
                            placeholder="type in the link"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormDescription>
                        Type in the link for the class you will be tutoring
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="w-full">
                {fetchingStudents ? (
                  <div className="text-sm text-gray-500 p-2">
                    Loading students...
                  </div>
                ) : !students || students.length === 0 ? (
                  <div className="text-sm text-gray-500 p-2">
                    No available students to have a lesson with.
                  </div>
                ) : null}
                <FormField
                  control={form.control}
                  name="Students"
                  render={() => (
                    <FormItem>
                      <FormLabel>Student(s)</FormLabel>
                      <div className="grid grid-cols-1 sm:grid-cols-2">
                        {students.map((student: any) => (
                          <FormField
                            key={student.id}
                            control={form.control}
                            name="Students"
                            render={({ field }) => {
                              return (
                                <FormItem
                                  key={student.id}
                                  className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                  <FormControl>
                                    <Checkbox
                                      disabled={isPending}
                                      checked={field.value?.includes(
                                        student.id
                                      )}
                                      onCheckedChange={(checked: any) => {
                                        return checked
                                          ? field.onChange([
                                              ...field.value,
                                              student.id,
                                            ])
                                          : field.onChange(
                                              Array.isArray(field.value)
                                                ? field.value.filter(
                                                    (value: any) =>
                                                      value !== student.id
                                                  )
                                                : []
                                            );
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="text-sm font-normal">
                                    {student.student_name}
                                  </FormLabel>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                      </div>
                      <FormDescription>
                        Select the student(s) you would like to tutor
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormError message={error} />
              <FormSuccess message={success} />
              <button
                className="rounded-sm bg-green-600 hover:bg-green-400 w-full p-2 mt-2 text-white"
                type="submit"
                disabled={isPending} // Disable submit button during loading
                hidden={!showSubmit}
              >
                Submit
              </button>
            </form>
          </Form>
          <button
            onClick={closeDialog}
            className="w-full ring-1 ring-green-600 text-black rounded-sm hover:bg-green-50 p-2 mt-2"
            disabled={isPending} // Disable close button during loading
          >
            Close
          </button>
        </CustomAlertDialog>
      </div>
    </div>
  );
}
