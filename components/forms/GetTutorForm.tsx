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
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { Check, ChevronsUpDown } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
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
  const [schools, setSchools] = useState<any>([]);
  const [subjects, setSubjects] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [schoolsLoading, setSchoolsLoading] = useState(false);
  const [schoolSearchQuery, setSchoolSearchQuery] = useState("");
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

  // Debounced school search
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (schoolSearchQuery.length > 0) {
        fetchSchools(schoolSearchQuery);
      } else {
        // Load initial set of schools when search is empty
        fetchSchools("");
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [schoolSearchQuery]);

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

  async function fetchSchools(search: string) {
    try {
      setSchoolsLoading(true);
      const url = new URL(`${baseUrl}/api/database/schools/getSchools`);
      if (search) {
        url.searchParams.set("search", search);
      }
      url.searchParams.set("limit", "50");

      const resSchools = await fetch(url.toString());
      const dataSchools = await resSchools.json();

      if (dataSchools.success != true) {
        console.error("Error:", dataSchools.error);
      }

      setSchools(dataSchools.data);
    } catch (error) {
      console.error("Error fetching schools", error);
    } finally {
      setSchoolsLoading(false);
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
      <div className="flex flex-col justify-center items-center rounded-xl p-6 md:p-8 bg-white shadow-lg border border-gray-200 max-w-[800px] w-full">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 w-full"
        >
          <div className="mb-4 w-full">
            <div className="rounded-md bg-yellow-50 border border-yellow-200 p-3 text-sm text-yellow-800">
              If you are applying for lessons for more than one student, please
              resubmit this form for each additional student and provide their
              individual details.
            </div>
          </div>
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
                              ? schools.find(
                                  (school: any) => school.value === field.value,
                                )?.label
                              : "Select school..."}
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="max-w-[300px] carousal:max-w-[400px] sm:max-w-[500px] p-0">
                        <Command shouldFilter={false}>
                          <CommandInput
                            placeholder="Search school..."
                            value={schoolSearchQuery}
                            onValueChange={setSchoolSearchQuery}
                          />
                          <CommandEmpty>
                            {schoolsLoading
                              ? "Searching..."
                              : "No school found. Try a different search term."}
                          </CommandEmpty>
                          <ScrollArea className="h-72 rounded-md">
                            <CommandGroup>
                              {schools.map((school: any) => (
                                <CommandItem
                                  value={school.label}
                                  disabled={isPending}
                                  key={school.value}
                                  onSelect={() => {
                                    form.setValue("School", school.value);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      field.value === school.value
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {school.label}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </ScrollArea>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </FormControl>
                  <FormDescription>
                    Select the school the student is attending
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
                                            (value) => value !== subject.id,
                                          ),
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
                    Select the subject(s) the student would like to get tutored
                    in.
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
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground",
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
                        autoFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormDescription>
                    Please select the prefered start date for the students
                    lessons
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormError message={error} />
          <FormSuccess message={success} />
          <Button
            className="bg-green-900 hover:bg-green-700 w-full font-bold text-white py-6 text-lg"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "Submitting..." : "Submit Application"}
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
