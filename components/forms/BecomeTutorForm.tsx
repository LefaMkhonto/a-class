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
import { ScrollArea } from "@/components/ui/scroll-area";
import * as React from "react";
import { useState, useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronsUpDown } from "lucide-react";
import AlertDialogue from "@/components/common/AlertDialogue";
import CustomeAlertDialogContent from "@/components/custom/CustomAlertDialogContent";
import { FormError } from "../custom/customFormError";
import { FormSuccess } from "../custom/customFormSuccess";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";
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
import { Checkbox } from "../ui/checkbox";
import { becomeTutorSchema } from "@/validation/become-tutor";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { z } from "zod";
import { becomeTutor } from "@/actions/become-tutor";

interface becomeTutorProps {
  userID: string;
}

export default function BecomeTutorForm({ userID }: becomeTutorProps) {
  const router = useRouter();
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [base64, setBase64] = useState<string>("");
  const [subjects, setSubjects] = useState<any>([]);
  const [varsities, setVarsities] = useState<any>([]);
  const [degrees, setDegrees] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof becomeTutorSchema>>({
    defaultValues: {
      Degree: "",
      Subject: [],
      Varsity: "",
      MatricResults: "",
      StateOfStudy: undefined,
    },
    mode: "onChange",
    resolver: zodResolver(becomeTutorSchema),
  });
  const fileRef = form.register("MatricResults", { required: true });

  useEffect(() => {
    fetchSubject();
    fetchVarsity();
    fetchDegree();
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
  async function fetchVarsity() {
    try {
      const res = await fetch(`${baseUrl}/api/database/varsities/getVarsities`);
      const data = await res.json();

      if (data.success != true) {
        console.error("Error:", data.error);
      }

      setVarsities(data.data);
    } catch (error) {
      console.error("Error fetching records", error);
    }
  }
  async function fetchDegree() {
    try {
      const res = await fetch(`${baseUrl}/api/database/degrees/getDegrees`);
      const data = await res.json();

      if (data.success != true) {
        console.error("Error:", data.error);
      }

      setDegrees(data.data);
    } catch (error) {
      console.error("Error fetching records", error);
    }
  }

  // image management of the image uploaded
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedFile(file);
    }
  };

  async function onSubmit(values: z.infer<typeof becomeTutorSchema>) {
    setError("");
    setSuccess("");

    const sumbmittedValues = {
      ...values,
      PDFFile: selectedFile,
      userID: userID,
    };
    startTransition(async () => {
      becomeTutor(sumbmittedValues).then(async (data) => {
        setError(data.error);

        if (data.success === true) {
          setSuccess(
            "Successful tutoring application. We will email you on the status of your application in due time.",
          );
          router.push("/");
        }
      });
    });
  }

  return (
    <Form {...form}>
      <div className="flex flex-col justify-center items-center rounded-xl p-6 md:p-8 bg-white shadow-lg border border-gray-200 max-w-[800px] w-full">
        <div className="mb-6 w-full">
          <div className="rounded-md bg-green-50 border border-green-200 p-4">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
              <div className="text-sm text-green-800">
                <p className="font-semibold mb-1">Application Requirements</p>
                <p>
                  Please complete all fields below. We're looking for dedicated
                  tutors who are passionate about education and helping students
                  succeed.
                </p>
              </div>
            </div>
          </div>
        </div>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 w-full"
        >
          <div className="w-full">
            <FormField
              control={form.control}
              name="Degree"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Degree</FormLabel>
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
                              ? degrees.find(
                                  (school: any) => school.value === field.value,
                                )?.label
                              : "Select degree..."}
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="max-w-[300px] carousal:max-w-[400px] sm:max-w-[500px] p-0">
                        <Command>
                          <CommandInput placeholder="Search degree..." />
                          <CommandEmpty>Loading...</CommandEmpty>
                          <ScrollArea className="h-72 rounded-md">
                            <CommandGroup>
                              {degrees.map((degree: any) => (
                                <CommandItem
                                  value={degree.label}
                                  disabled={isPending}
                                  key={degree.value}
                                  onSelect={() => {
                                    form.setValue("Degree", degree.value);
                                  }}
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      field.value === degree.value
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {degree.label}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </ScrollArea>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </FormControl>
                  <FormDescription>
                    Select the degree title that best matches your completed or
                    current studies.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-full">
            <FormField
              control={form.control}
              name="Varsity"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Varsity</FormLabel>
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
                            ? varsities.find(
                                (school: any) => school.value === field.value,
                              )?.label
                            : "Select varsity..."}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="max-w-[300px] carousal:max-w-[400px] sm:max-w-[500px] p-0">
                      <Command>
                        <CommandInput placeholder="Search varsity..." />
                        <CommandEmpty>Loading...</CommandEmpty>
                        <ScrollArea className="h-72 rounded-md">
                          <CommandGroup>
                            {varsities.map((school: any) => (
                              <CommandItem
                                value={school.label}
                                disabled={isPending}
                                key={school.value}
                                onSelect={() => {
                                  form.setValue("Varsity", school.value);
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
                  <FormDescription>
                    Select the tertiary institution that you are currently
                    attending or have attended.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-full">
            <FormField
              control={form.control}
              name="StateOfStudy"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Level of Study</FormLabel>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={isPending}
                    className="flex flex-col space-y-1"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="undergrad" />
                      </FormControl>
                      <FormLabel className="font-normal">
                        Undergraduate
                      </FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="honours" />
                      </FormControl>
                      <FormLabel className="font-normal">Honours</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="masters" />
                      </FormControl>
                      <FormLabel className="font-normal">Masters</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="doctrate" />
                      </FormControl>
                      <FormLabel className="font-normal">PhD</FormLabel>
                    </FormItem>
                  </RadioGroup>
                  <FormDescription>
                    Select the option that describes your current varsity level
                    of study.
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
                    Select the subject(s) you would like to tutor
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="w-full">
            <FormField
              control={form.control}
              name="MatricResults"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Upload your matric results</FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      {...fileRef}
                      accept="application/pdf"
                      onChange={handleFileChange}
                      disabled={isPending}
                    />
                  </FormControl>
                  <FormDescription>
                    Upload a PDF file of your matric results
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
            {isPending ? "Submitting Application..." : "Submit Application"}
          </Button>
        </form>
      </div>
    </Form>
  );
}
