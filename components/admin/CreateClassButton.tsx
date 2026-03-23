"use client";

import { Button } from "../ui/button";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, ChevronsUpDown } from "lucide-react";
import { z } from "zod";
import { useEffect, useState, useTransition } from "react";
import { createClass } from "@/actions/create-class";
import CustomAlertDialog from "../custom/CustomAlertDialogue";
import { FormError } from "../custom/customFormError";
import { FormSuccess } from "../custom/customFormSuccess";

import { CreateClassSchema } from "@/validation/create-class";

interface createClassProps {
  ID: string;
}

export default function CreateClassButton({ ID }: createClassProps) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [showSubmit, setShowSubmit] = useState(true);
  const [subjects, setsubjects] = useState<any>([]);
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");

  const form = useForm<z.infer<typeof CreateClassSchema>>({
    defaultValues: {
      Grade: "",
      Subject: "",
      SpecialCase: "",
      PriceOverride: "",
      TutorHourlyRate: "",
    },
    resolver: zodResolver(CreateClassSchema),
  });

  // Fetching tutors from database
  useEffect(() => {
    async function fetchData() {
      try {
        const subjectRes = await fetch(`/api/database/subjects/getSubjects`);
        const subjectData = await subjectRes.json();

        if (subjectData.success !== true) {
          console.error("Error:", subjectData.error);
        }
        setsubjects(subjectData.data);
      } catch (error) {
        console.error("Error fetching records:", error);
      }
    }
    fetchData();
  }, [baseUrl]);

  async function onSubmit(values: z.infer<typeof CreateClassSchema>) {
    console.log("submit button clicked");
    setLoading(true);
    const submittedValues = {
      ...values,
      ID: ID,
    };
    startTransition(async () => {
      setError("");
      setSuccess("");
      createClass(submittedValues).then(async (data) => {
        setError(data.error);

        if (data.success === true) {
          setSuccess("Successfully created a class");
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
        <p className="text-slate-400 text-sm">Create Class </p>
      </div>
      <div className="flex">
        <CustomAlertDialog open={open} onClose={closeDialog} loading={loading}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="w-full">
                <h2 className="text-xl font-semibold mb-4">Create Class</h2>

                <FormField
                  control={form.control}
                  name="Grade"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Grade</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Enter grade"
                          {...field}
                          disabled={isPending}
                        />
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

                <FormField
                  control={form.control}
                  name="SpecialCase"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Special Case (optional)</FormLabel>
                      <FormControl>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={isPending}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Normal class" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="normal">Normal class</SelectItem>
                            <SelectItem value="in-person">In-person</SelectItem>
                            <SelectItem value="one-on-one">
                              One-on-one
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormDescription>
                        Select a special case only if the class requires
                        matching students.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="PriceOverride"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Student Hourly Rate (price per hour parents pay)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={0}
                          placeholder="Enter student hourly rate"
                          {...field}
                          disabled={isPending}
                        />
                      </FormControl>
                      <FormDescription>
                        Required when a special case is selected.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="TutorHourlyRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Tutor Hourly Rate (price per hour tutors receive)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={0}
                          placeholder="Enter tutor hourly rate"
                          {...field}
                          disabled={isPending}
                        />
                      </FormControl>
                      <FormDescription>
                        Leave blank to use the tutor's default rate.
                      </FormDescription>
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
                  Create Class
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
