"use client";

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

import CustomAlertDialog from "../custom/CustomAlertDialogue";
import { FormError } from "../custom/customFormError";
import { FormSuccess } from "../custom/customFormSuccess";

import { createClass } from "@/actions/create-class";
import { RequestLessonSchema } from "@/validation/request-lesson";
import { requestLesson } from "@/actions/request-lesson";

interface requestLessonProps {
  ID: string;
}

export default function RequestLessonButton({ ID }: requestLessonProps) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [showSubmit, setShowSubmit] = useState(true);
  const [subjects, setSubjects] = useState<any>([]);
  const [students, setStudents] = useState<any>([]);
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");

  const form = useForm<z.infer<typeof RequestLessonSchema>>({
    defaultValues: {
      Student: "",
      Subject: "",
    },
    resolver: zodResolver(RequestLessonSchema),
  });

  // Fetching tutors from database
  useEffect(() => {
    async function fetchData() {
      try {
        const subjectRes = await fetch(
          `${baseUrl}/api/database/subjects/getSubjects`,
        );
        const subjectData = await subjectRes.json();

        if (subjectData.success !== true) {
          console.error("Error:", subjectData.error);
        }
        setSubjects(subjectData.data);

        const res = await fetch(
          `${baseUrl}/api/database/parents/getStudentsByID?user_id=${ID}`,
        ); // getClasses

        const data = await res.json();

        if (data.success != true) {
          console.error("Error:", data.error);
        }

        setStudents(data.data);
      } catch (error) {
        console.error("Error fetching records:", error);
      }
    }
    fetchData();
  }, []);

  const router = useRouter();

  async function onSubmit(values: z.infer<typeof RequestLessonSchema>) {
    console.log("submit button clicked");
    setLoading(true);
    const submittedValues = {
      ...values,
    };

    startTransition(async () => {
      setError("");
      setSuccess("");
      requestLesson(submittedValues).then(async (data) => {
        setError(data.error);

        if (data.success === true) {
          setSuccess("Successfully applied for another lesson");
          setLoading(false);
          setShowSubmit(false);
          setTimeout(() => window.location.reload(), 3000);
        }

        setLoading(false);
      });
    });
  }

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
        <p className="text-slate-400 text-sm">Request another lesson </p>
      </div>
      <div className="flex">
        <CustomAlertDialog open={open} onClose={closeDialog} loading={loading}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="w-full">
                <h2 className="text-xl font-semibold mb-4">
                  Request Another Lesson
                </h2>

                <FormField
                  control={form.control}
                  name="Student"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Student</FormLabel>
                      <FormControl>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                role="combobox"
                                disabled={isPending}
                                className={cn(
                                  "w-full justify-between",
                                  !field.value && "text-muted-foreground",
                                )}
                              >
                                {field.value
                                  ? students.find(
                                      (student: any) =>
                                        student.id === field.value,
                                    )?.student_name
                                  : "Select Student..."}
                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="max-w-[300px] carousal:max-w-[400px] sm:max-w-[500px] p-0">
                            <Command>
                              <CommandInput placeholder="Search student..." />
                              <CommandEmpty>Loading...</CommandEmpty>
                              <ScrollArea className="h-72 rounded-md">
                                <CommandGroup>
                                  {students.map((student: any) => (
                                    <CommandItem
                                      value={student.student_name}
                                      disabled={isPending}
                                      key={student.id}
                                      onSelect={() => {
                                        form.setValue("Student", student.id);
                                      }}
                                    >
                                      <Check
                                        className={cn(
                                          "mr-2 h-4 w-4",
                                          field.value === student.id
                                            ? "opacity-100"
                                            : "opacity-0",
                                        )}
                                      />
                                      {student.student_name}
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              </ScrollArea>
                            </Command>
                          </PopoverContent>
                        </Popover>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="Subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Subject</FormLabel>
                      <FormControl>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                role="combobox"
                                disabled={isPending}
                                className={cn(
                                  "w-full justify-between",
                                  !field.value && "text-muted-foreground",
                                )}
                              >
                                {field.value
                                  ? subjects.find(
                                      (subject: any) =>
                                        subject.id === field.value,
                                    )?.label
                                  : "Select Subject..."}
                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="max-w-[300px] carousal:max-w-[400px] sm:max-w-[500px] p-0">
                            <Command>
                              <CommandInput placeholder="Search subject..." />
                              <CommandEmpty>Loading...</CommandEmpty>
                              <ScrollArea className="h-72 rounded-md">
                                <CommandGroup>
                                  {subjects.map((subject: any) => (
                                    <CommandItem
                                      value={subject.label}
                                      disabled={isPending}
                                      key={subject.id}
                                      onSelect={() => {
                                        form.setValue("Subject", subject.id);
                                      }}
                                    >
                                      <Check
                                        className={cn(
                                          "mr-2 h-4 w-4",
                                          field.value === subject.id
                                            ? "opacity-100"
                                            : "opacity-0",
                                        )}
                                      />
                                      {subject.label}
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              </ScrollArea>
                            </Command>
                          </PopoverContent>
                        </Popover>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormError message={error} />
                <FormSuccess message={success} />

                <button
                  type="submit"
                  className="rounded-sm bg-green-900 hover:bg-green-800 w-full p-2 mt-4 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isPending}
                  hidden={!showSubmit}
                >
                  Request Lesson
                </button>
              </div>
            </form>
          </Form>
          <button
            onClick={closeDialog}
            className="w-full ring-1 ring-green-900 text-black rounded-sm hover:bg-green-50 p-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isPending}
          >
            Cancel
          </button>
        </CustomAlertDialog>
      </div>
    </div>
  );
}
