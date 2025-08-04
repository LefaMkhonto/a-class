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

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import CustomAlertDialog from "../custom/CustomAlertDialogue";
import { FormError } from "../custom/customFormError";
import { FormSuccess } from "../custom/customFormSuccess";
import { payTutor } from "@/actions/pay-tutor";
import { PayTutorSchema } from "@/validation/pay-tutor";

interface PayTutorProps {
  ID: string;
  classID: string;
}

export default function PayTutorButton({ ID, classID }: PayTutorProps) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [tutors, setTutors] = useState<any>([]);
  const [showSubmit, setShowSubmit] = useState(true);
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");

  const form = useForm<z.infer<typeof PayTutorSchema>>({
    defaultValues: {
      Amount: "",
    },
    resolver: zodResolver(PayTutorSchema),
  });

  // Fetching tutors from database
  useEffect(() => {
    async function fetchData() {
      try {
        const tutorRes = await fetch(
          `${baseUrl}/api/database/tutors/getTutors`
        );
        const tutorData = await tutorRes.json();

        if (tutorData.success !== true) {
          console.error("Error:", tutorData.error);
        }
        setTutors(tutorData.data);
      } catch (error) {
        console.error("Error fetching records:", error);
      }
    }
    fetchData();
  }, []);

  const router = useRouter();

  async function onSubmit(values: z.infer<typeof PayTutorSchema>) {
    console.log("submit button clicked");
    setLoading(true);
    const submittedValues = {
      ...values,
      ID: ID,
      classID: classID,
    };
    startTransition(async () => {
      setError("");
      setSuccess("");
      payTutor(submittedValues).then(async (data) => {
        setError(data.error);

        if (data.success === true) {
          setSuccess("Successfully paid the tutor");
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
        <p className="text-slate-400 text-sm">Pay Tutor</p>
      </div>
      <div className="flex">
        <CustomAlertDialog open={open} onClose={closeDialog} loading={loading}>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="w-full">
                <FormField
                  control={form.control}
                  name="Amount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payment Amount</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Enter amount"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormError message={error} />
                <FormSuccess message={success} />
                <button
                  type="submit"
                  className="rounded-sm bg-green-600 hover:bg-green-400 w-full p-2 mt-2 text-white"
                  disabled={isPending}
                  hidden={!showSubmit}
                >
                  Pay Tutor
                </button>
              </div>
            </form>
          </Form>
          <button
            onClick={closeDialog}
            className="w-full ring-1 ring-green-600 text-black rounded-sm hover:bg-green-50 p-2 mt-2"
            disabled={isPending}
          >
            Close
          </button>
        </CustomAlertDialog>
      </div>
    </div>
  );
}
