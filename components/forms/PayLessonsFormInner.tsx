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

type FormSchema = Record<string, number>;

export default function PayLessonsFormInner({
  userID,
  schema,
  defaultValues,
  classes,
}: {
  userID: string;
  schema: z.ZodObject<any>;
  defaultValues: FormSchema;
  classes: any[];
}) {
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormSchema>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const closeDialog = () => {
    if (!loading) {
      setOpen(false);
      setLoading(true);
    }
  };

  const openDialog = () => {
    setLoading(false);
    setOpen(true);
  };

  async function validateSubmit(values: FormSchema) {
    setError("");
    setSuccess("");

    const submittedValues = {
      values,
      userID: userID,
    };

    console.log("Submitted values:", submittedValues);
    const hasAtLeastOne = Object.values(submittedValues.values).some(
      (val) => val > 0
    );
    if (!hasAtLeastOne) {
      setError("Please enter at least one class greater than 0.");
      return;
    }
    openDialog();
  }

  async function onSubmit(values: FormSchema) {
    setError("");
    setSuccess("");

    const submittedValues = {
      ...values,
      userID: userID,
    };
    startTransition(async () => {
      payLesson(submittedValues).then(async (data) => {
        // setError(data.error);

        if (data.success === true) {
          setSuccess("Successfully paid for lessons");
        }
      });
    });
  }

  return (
    <div className="flex">
      {form ? (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(validateSubmit)}>
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Pay Tutor</h1>
              <p className="text-sm text-gray-500">Each class is R300.00</p>
            </div>
            <div className="w-full">
              <FormDescription>
                Enter in the number of classes you want to pay for. The total
                amount will be calculated based on the number of classes and the
                payment amount.
              </FormDescription>
              {classes.map(
                (cls: {
                  membership: any;
                  subject_label: string;
                  student_name: string;
                }) => (
                  <FormField
                    key={cls.membership.id}
                    control={form.control}
                    name={cls.membership.id}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {cls.subject_label} - {cls.student_name}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder={`Number of classes for ${cls.subject_label}`}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )
              )}
              <FormError message={error} />
              <FormSuccess message={success} />
            </div>
            <Button
              type="submit"
              className="rounded-sm bg-green-600 hover:bg-green-400 w-full p-2 mt-2 text-white"
            >
              Pay Tutor
            </Button>
            <CustomAlertDialog
              open={open}
              onClose={closeDialog}
              loading={loading}
            >
              <div className="mt-4">
                <table className="table-auto w-full border-collapse border border-gray-300">
                  <thead>
                    <tr>
                      <th className="border border-gray-300 px-4 py-2">
                        Student - Subject
                      </th>
                      <th className="border border-gray-300 px-4 py-2">
                        Duration
                      </th>
                      <th className="border border-gray-300 px-4 py-2">
                        Unit Price (R)
                      </th>
                      <th className="border border-gray-300 px-4 py-2">
                        Amount (R)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {classes.map(
                      (cls: {
                        membership: any;
                        subject_label: string;
                        student_name: string;
                      }) => {
                        const no_lessons = form.watch(cls.membership.id) || 0;
                        const unit_price = 300;
                        return (
                          <tr key={cls.membership.id}>
                            <td className="border border-gray-300 px-4 py-2">
                              {cls.student_name} - {cls.subject_label}
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              2 Hours X {no_lessons}
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              {unit_price}
                            </td>
                            <td className="border border-gray-300 px-4 py-2">
                              {no_lessons * unit_price}
                            </td>
                          </tr>
                        );
                      }
                    )}
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-bold">
                        Total
                      </td>
                      <td className="border border-gray-300 px-4 py-2"></td>
                      <td className="border border-gray-300 px-4 py-2"></td>
                      <td className="border border-gray-300 px-4 py-2 font-bold">
                        {classes.reduce(
                          (
                            total: number,
                            cls: { membership: { id: string } }
                          ) => {
                            const amount =
                              (form.watch(cls.membership.id) || 0) * 300;
                            return total + amount;
                          },
                          0
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <button
                  type="submit"
                  className="rounded-sm bg-blue-600 hover:bg-blue-400 w-full p-2 mt-4 text-white"
                  disabled={isPending}
                  onClick={async () => {
                    await form.handleSubmit(onSubmit)();
                    closeDialog();
                  }}
                >
                  Confirm Payment
                </button>
                <button
                  onClick={closeDialog}
                  className="w-full ring-1 ring-green-600 text-black rounded-sm hover:bg-green-50 p-2 mt-2"
                  disabled={isPending}
                >
                  Close
                </button>
              </div>
            </CustomAlertDialog>
          </form>
        </Form>
      ) : (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500">Loading...</p>
        </div>
      )}
    </div>
  );
}
