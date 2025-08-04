"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { generatePaymentSchema } from "@/validation/pay-lessons";
import { Button } from "../ui/button";
import CustomAlertDialog from "../custom/CustomAlertDialogue";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { FormError } from "../custom/customFormError";
import { Input } from "../ui/input";
import { FormSuccess } from "../custom/customFormSuccess";
import { useState, useTransition, useEffect } from "react";
import { payLesson } from "@/actions/pay-lesson";
import PayLessonsFormInner from "./PayLessonsFormInner";

interface PayLessonsProps {
  userID: string;
}

type FormSchema = Record<string, number>;

export default function PayLessonsForm({ userID }: PayLessonsProps) {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<{
    schema: z.ZodObject<Record<string, z.ZodTypeAny>>;
    defaultValues: FormSchema;
    classes: any[];
  } | null>(null);

  useEffect(() => {
    fetchClasses();
  }, []);

  async function fetchClasses() {
    try {
      const res = await fetch(
        `${baseUrl}/api/database/parents/getClasses?user_id=${userID}`
      );
      const data = await res.json();
      if (data.success != true) {
        console.error("Error:", data.error);
      }
      const classes = data.data;
      console.log("Form data:", { classes: data.data });
      const membershipIDs = classes.map(
        (item: { membership: { id: string } }) => item.membership.id
      );
      const schema = generatePaymentSchema(membershipIDs);
      const defaultValues = Object.fromEntries(
        membershipIDs.map((id: any) => [id, "0"])
      );

      setFormData({ schema, defaultValues, classes: data.data });
      setLoading(false);
      console.log("Form data:", { schema, defaultValues, classes: data.data });
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  }

  if (loading || !formData) {
    return <p>Loading form...</p>;
  }

  return (
    <div className="flex">
      {!loading || formData ? (
        <PayLessonsFormInner
          userID={userID}
          schema={formData.schema}
          defaultValues={formData.defaultValues}
          classes={formData.classes}
        />
      ) : (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500">Loading...</p>
        </div>
      )}
    </div>
  );
}
