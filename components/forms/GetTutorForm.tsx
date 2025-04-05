"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";
import * as React from "react";
import { useState, useEffect, useTransition } from "react";
import { CalendarIcon } from "lucide-react";
import AlertDialogue from "../common/AlertDialogue";
import { Checkbox } from "@/components/ui/checkbox";
import CustomeAlertDialogContent from "@/components/custom/CustomAlertDialogContent";
import { FormError } from "../custom/customFormError";
import { FormSuccess } from "../custom/customFormSuccess";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { getTutor } from "@/actions/get-tutor";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getTutorSchema } from "@/validation/get-tutor";
import { z } from "zod";

interface getTutorProps {
  userID: string;
}

export default function GetTutorForm({ userID }: getTutorProps) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [subjects, setSubjects] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const form = useForm<z.infer<typeof getTutorSchema>>({
    defaultValues: {
      LessonEmail: "",
      School: "",
      StudentName: "",
      Subject: [],
    },
    mode: "onChange",
    resolver: zodResolver(getTutorSchema),
  });

  useEffect(() => {
    fetchSubject();
  }, []);
  async function fetchSubject() {
    try {
      const res = await fetch(`${baseUrl}/api/database/subjects/getSubjects`);
      const data = await res.json();

      if (data.success != true) {
        console.error("Error:", data.error);
      }

      setSubjects(data.data);
    } catch (error) {
      console.error("Error fetching records", error);
    }
  }

  async function onSubmit(values: z.infer<typeof getTutorSchema>) {
    setError("");
    setSuccess("");

    const submittedValues = {
      ...values,
      userID: userID,
    };
    startTransition(async () => {
      getTutor(submittedValues).then(async (data) => {
        setError(data.error);

        if (data.success === true) {
          setSuccess("Successful tutoring application");
        }
      });
    });
  }

  return (
    <Form {...form}>
      <div className="flex flex-col justify-center items-center rounded-xl p-4 md:p-6 mx-6 md:mx-12 ring-1 ring-black max-w-[800px] justify-items-center">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 w-full"
        >
          <div className="w-full">
            <FormField
              control={form.control}
              name="StudentName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Student Name</FormLabel>
                  <FormControl>
                    <div className="flex space-x-2">
                      {" "}
                      <Input
                        placeholder="Amohelang"
                        {...field}
                        disabled={isPending}
                      />
                    </div>
                  </FormControl>
                  <FormDescription>
                    Type in the first name of the student requiring tutoring
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-full">
            <FormField
              control={form.control}
              name="School"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>School</FormLabel>
                  <FormControl>
                    <div className="flex space-x-2">
                      <Input
                        disabled={isPending}
                        placeholder="A-class Primary"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormDescription>
                    Type in the school the student is currently attending
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-full">
            <FormField
              control={form.control}
              name="Subject"
              render={() => (
                <FormItem>
                  <FormLabel>Subject(s)</FormLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-2">
                    {subjects.map((subject: any) => (
                      <FormField
                        key={subject.id}
                        control={form.control}
                        name="Subject"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={subject.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  disabled={isPending}
                                  checked={field.value?.includes(subject.id)}
                                  onCheckedChange={(checked: any) => {
                                    return checked
                                      ? field.onChange([
                                          ...field.value,
                                          subject.id,
                                        ])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== subject.id
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="text-sm font-normal">
                                {subject.label}
                              </FormLabel>
                            </FormItem>
                          );
                        }}
                      />
                    ))}
                  </div>
                  <FormDescription>
                    Select the subject(s) you would like to get tutored in
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-full">
            <FormField
              control={form.control}
              name="LessonEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email used for Lessons</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="admin@a-class-tutoring.co.za"
                      {...field}
                      disabled={isPending}
                    />
                  </FormControl>
                  <FormDescription>
                    Type in the email online lessons will be conducted on.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-full">
            <FormField
              control={form.control}
              name="StartDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Start Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            " pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormDescription>
                    Please select the prefered start date for your lesson
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormError message={error} />
          <FormSuccess message={success} />
          <Button
            className="bg-green-600 hover:bg-green-400 w-full font-bold"
            type="submit"
          >
            Submit
          </Button>
        </form>
        <AlertDialogue open={open} loading={loading}>
          <CustomeAlertDialogContent
            title="Thank you for submitting your book"
            description="We will keep you updated on any potential buyers at your school."
          />
        </AlertDialogue>
      </div>
    </Form>
  );
}
