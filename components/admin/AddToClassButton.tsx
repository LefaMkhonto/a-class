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

import CustomAlertDialog from "../custom/CustomAlertDialogue";
import { AddToClassSchema } from "@/validation/add-to-class";
import { addToClass } from "@/actions/add-to-class";
import { FormError } from "../custom/customFormError";
import { FormSuccess } from "../custom/customFormSuccess";

interface AddToClassProps {
  ID: string;
}

export default function AddToClass({ ID }: AddToClassProps) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [showSubmit, setShowSubmit] = useState(true);
  const [classes, setClass] = useState<any>([]);
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");

  const form = useForm<z.infer<typeof AddToClassSchema>>({
    defaultValues: {
      Class: "",
    },
    resolver: zodResolver(AddToClassSchema),
  });

  //getting classs from database
  useEffect(() => {
    async function fetchData() {
      try {
        const classRes = await fetch(
          `${baseUrl}/api/database/classes/getClasses`,
        );
        const classData = await classRes.json();

        if (classData.success != true) {
          console.error("Error:", classData.error);
        }
        setClass(classData.data);
      } catch (error) {
        console.error("Error fetching records:", error);
      }
    }
    fetchData();
  }, []);

  const router = useRouter();

  async function onSubmit(values: z.infer<typeof AddToClassSchema>) {
    console.log("submit button clicked");
    setLoading(true);
    const sumbmittedValues = {
      ...values,
      ID: ID,
    };
    startTransition(async () => {
      setError("");
      setSuccess("");
      addToClass(sumbmittedValues).then(async (data) => {
        setError(data.error);

        if (data.success === true) {
          setSuccess("Successfully added student to class");
          setLoading(false);
          setShowSubmit(false);
          setTimeout(() => window.location.reload(), 3000);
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
        <p className="text-slate-400 text-sm">Add to Lesson</p>
      </div>
      <div className="flex ">
        <CustomAlertDialog open={open} onClose={closeDialog} loading={loading}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="w-full">
                <h2 className="text-xl font-semibold mb-4">
                  Add Student to Class
                </h2>

                <FormField
                  control={form.control}
                  name="Class"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Select Class</FormLabel>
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
                                  ? classes.find(
                                      (lesson: any) =>
                                        lesson.id === field.value,
                                    )?.subjectLable +
                                    " - " +
                                    classes.find(
                                      (lesson: any) =>
                                        lesson.id === field.value,
                                    )?.grade +
                                    " - " +
                                    classes.find(
                                      (lesson: any) =>
                                        lesson.id === field.value,
                                    )?.tutor_name
                                  : "Select Class..."}
                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="max-w-[300px] carousal:max-w-[400px] sm:max-w-[500px] p-0">
                            <Command>
                              <CommandInput placeholder="Search class..." />
                              <CommandEmpty>Loading...</CommandEmpty>
                              <ScrollArea className="h-72 rounded-md">
                                <CommandGroup>
                                  {classes.map((lesson: any) => (
                                    <CommandItem
                                      value={lesson.subjectLable}
                                      disabled={isPending}
                                      key={lesson.id}
                                      onSelect={() => {
                                        form.setValue("Class", lesson.id);
                                      }}
                                    >
                                      <Check
                                        className={cn(
                                          "mr-2 h-4 w-4",
                                          field.value === lesson.id
                                            ? "opacity-100"
                                            : "opacity-0",
                                        )}
                                      />
                                      {`${lesson.subjectLable} - ${lesson.grade} - ${lesson.tutor_name}`}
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
                  Add Student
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
