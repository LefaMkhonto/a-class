"use client";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useState, useTransition } from "react";
import { confirmLessonSchema } from "@/validation/confirm-lesson";
import CustomAlertDialog from "../custom/CustomAlertDialogue";
import { FormError } from "../custom/customFormError";
import { FormSuccess } from "../custom/customFormSuccess";
import { confirmLesson } from "@/actions/confirm-lesson";

interface confirmLessonProps {
  classID: string;
}

export default function ConfirmLesson({ classID }: confirmLessonProps) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [showSubmit, setShowSubmit] = useState(true);
  const [students, setStudents] = useState<any>([]);
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [fetchingStudents, setFetchingStudents] = useState(true);

  const form = useForm<z.infer<typeof confirmLessonSchema>>({
    defaultValues: {
      Students: [],
      hoursCompleted: 1,
    },
    resolver: zodResolver(confirmLessonSchema),
  });

  // Getting students from database
  useEffect(() => {
    async function fetchData() {
      try {
        const classRes = await fetch(
          `/api/database/tutors/getStudents?class_id=${classID}`,
        );
        const classData = await classRes.json();

        if (classData.success != true) {
          console.error("Error:", classData.error);
        }

        setStudents(classData.data || []);
      } catch (error) {
        console.error("Error fetching records:", error);
      } finally {
        setFetchingStudents(false);
      }
    }
    fetchData();
  }, [baseUrl, classID]);

  async function onSubmit(values: z.infer<typeof confirmLessonSchema>) {
    console.log("submit button clicked");
    setLoading(true);
    const sumbmittedValues = {
      ...values,
      classID: classID,
    };
    startTransition(async () => {
      setError("");
      setSuccess("");
      confirmLesson(sumbmittedValues).then(async (data) => {
        setError(data.error);

        if (data.success === true) {
          setSuccess(data.message || "Successfully confirmed lesson");
          setLoading(false);
          setShowSubmit(false);
          setTimeout(() => window.location.reload(), 3000);
        } else {
          setLoading(false);
          setOpen(true);
        }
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
      form.reset();
      setError("");
      setSuccess("");
    }
  };

  return (
    <div>
      <div
        className="flex cursor-pointer !important items-center ring-1 ring-black space-x-3 sm:space-x-4 rounded-sm p-2 px-4 my-2"
        onClick={openDialog}
      >
        <p className="text-slate-400 text-sm">Confirm Lesson</p>
      </div>
      <div className="flex">
        <CustomAlertDialog open={open} onClose={closeDialog} loading={loading}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="w-full">
                <h2 className="text-xl font-semibold mb-4">Confirm Lesson</h2>

                {/* Loading State */}
                {fetchingStudents ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
                      <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4"></div>
                    </div>
                    <div className="space-y-2 mt-4">
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[1, 2, 3, 4].map((i) => (
                          <div key={i} className="flex items-center space-x-3">
                            <div className="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
                            <div className="h-4 bg-gray-200 rounded animate-pulse flex-1"></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : !students || students.length === 0 ? (
                  <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
                    <p className="text-sm text-red-800 font-medium">
                      ❌ Cannot Confirm Lesson
                    </p>
                    <p className="text-sm text-red-700 mt-2">
                      No students available with booked lessons. Only students
                      who have booked lessons can have them confirmed.
                    </p>
                  </div>
                ) : (
                  <>
                    <FormField
                      control={form.control}
                      name="hoursCompleted"
                      render={({ field }) => (
                        <FormItem className="mb-6">
                          <FormLabel>Hours Completed</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min="1"
                              step="0.5"
                              placeholder="Enter number of hours"
                              disabled={isPending}
                              {...field}
                              onChange={(e) =>
                                field.onChange(parseFloat(e.target.value))
                              }
                            />
                          </FormControl>
                          <FormDescription>
                            How many hours did the student(s) complete in this
                            lesson?
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="Students"
                      render={() => (
                        <FormItem>
                          <FormLabel>Student(s)</FormLabel>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                                            student.id,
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
                                                          value !== student.id,
                                                      )
                                                    : [],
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
                            Select the student(s) you have just tutored
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}

                <FormError message={error} />
                <FormSuccess message={success} />

                <button
                  className="rounded-sm bg-green-900 hover:bg-green-800 w-full p-2 mt-4 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={
                    isPending ||
                    fetchingStudents ||
                    !students ||
                    students.length === 0
                  }
                  hidden={!showSubmit}
                >
                  Confirm Lesson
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
