import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { checkout } from "@/actions/checkout";

import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CustomAlertDialog from "../custom/CustomAlertDialogue";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { FormError } from "../custom/customFormError";
import { Input } from "../ui/input";
import { FormSuccess } from "../custom/customFormSuccess";
import { useState, useTransition } from "react";

type FormSchema = Record<string, number>;

// Hourly billing model in ZAR
const STUDENT_HOURLY_RATE = 125; // R125 per hour
const TRANSACTION_FEE = 11.5;
const PAYMENT_METHOD_FEE_PERCENT = 0.035; // 3.5%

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

  const getPricePerHour = (cls: any) => {
    if (cls?.price_per_hour) {
      return Number(cls.price_per_hour) || STUDENT_HOURLY_RATE;
    }
    if (cls?.price_override && Number(cls.price_override) > 0) {
      return Number(cls.price_override);
    }
    if (
      cls?.membership?.price_override &&
      Number(cls.membership.price_override) > 0
    ) {
      return Number(cls.membership.price_override);
    }
    return STUDENT_HOURLY_RATE;
  };

  const getSpecialCaseLabel = (cls: any) => {
    const specialCase =
      cls?.special_case || cls?.membership?.special_case || "";
    return specialCase ? specialCase : "";
  };

  const lessonsTotal = classes.reduce(
    (total: number, cls: { membership: { id: string } }) => {
      const count = Number(form.watch(cls.membership.id)) || 0;
      return total + count * getPricePerHour(cls);
    },
    0,
  );

  const paymentMethodFee =
    Math.round(lessonsTotal * PAYMENT_METHOD_FEE_PERCENT * 100) / 100;

  const hasAnyLessons = classes.some(
    (cls: { membership: { id: string } }) =>
      (Number(form.watch(cls.membership.id)) || 0) > 0,
  );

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
      (val) => val > 0,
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
    setLoading(true);

    const submittedValues = {
      ...values,
      userID: userID,
    };
    startTransition(async () => {
      try {
        const checkoutData = await checkout(submittedValues);

        if (checkoutData.success && checkoutData.checkoutLink) {
          // Redirect to checkout link
          window.location.href = checkoutData.checkoutLink;
        } else if (checkoutData.error) {
          setError(
            typeof checkoutData.error === "string"
              ? checkoutData.error
              : "An error occurred while processing your payment",
          );
          setLoading(false);
        }
      } catch (err: any) {
        setError(err.message || "An error occurred while processing checkout");
        setLoading(false);
      }
    });
  }

  return (
    <div className="w-full">
      {form ? (
        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
          <div className="bg-green-900 text-white py-8 px-4 md:px-8 shadow-md">
            <div className="max-w-6xl mx-auto">
              <Link href="/parents">
                <Button
                  variant="ghost"
                  className="text-white hover:bg-green-800 hover:text-white mb-4 -ml-2"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Parents Dashboard
                </Button>
              </Link>
              <h1 className="text-3xl md:text-4xl font-bold">
                Pay for Lessons
              </h1>
              <p className="text-gray-200 mt-2 text-sm md:text-base">
                Choose how many lessons you want for each class. We will show
                your total and the transaction fee before you confirm.
              </p>
            </div>
          </div>
          <div className="container mx-auto py-8 px-4">
            <div className="max-w-6xl mx-auto">
              <div className="rounded-xl border bg-white/90 backdrop-blur p-6 shadow-sm transition-shadow hover:shadow-lg">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(validateSubmit)}>
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h2 className="text-xl font-semibold text-slate-900">
                            Lesson Selection
                          </h2>
                          <p className="text-sm text-slate-500">
                            Enter the number of lessons per class.
                          </p>
                        </div>
                        <div className="inline-flex items-center rounded-md border border-green-100 bg-green-50 px-3 py-2 text-sm text-green-800">
                          Base hourly rate: R{STUDENT_HOURLY_RATE.toFixed(2)}
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        {classes.map(
                          (cls: {
                            membership: any;
                            subject_label: string;
                            student_name: string;
                            special_case?: string;
                            price_per_hour?: number;
                          }) => (
                            <FormField
                              key={cls.membership.id}
                              control={form.control}
                              name={cls.membership.id}
                              render={({ field }) => (
                                <FormItem className="rounded-lg border bg-white p-4 transition-shadow hover:shadow-md">
                                  <FormLabel className="text-sm font-medium text-slate-700">
                                    {cls.subject_label} - {cls.student_name}
                                  </FormLabel>
                                  <div className="mt-1 text-xs text-slate-500">
                                    {getSpecialCaseLabel(cls)
                                      ? `Special case: ${getSpecialCaseLabel(cls)}`
                                      : "Standard class"}
                                    {` • Price: R${getPricePerHour(cls).toFixed(2)}`}
                                  </div>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      min={0}
                                      placeholder={`Number of lessons for ${cls.subject_label}`}
                                      className="mt-2"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          ),
                        )}
                      </div>

                      <div className="rounded-lg border bg-green-50/70 p-4">
                        <div className="flex items-center justify-between text-sm text-slate-600">
                          <span>Lessons total</span>
                          <span className="font-semibold text-slate-900">
                            R{lessonsTotal.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-slate-600 mt-2">
                          <span>Payment method fee (3.5%)</span>
                          <span className="font-semibold text-slate-900">
                            R{paymentMethodFee.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-slate-600 mt-2">
                          <span>Transaction fee</span>
                          <span className="font-semibold text-slate-900">
                            R{TRANSACTION_FEE.toFixed(2)}
                          </span>
                        </div>
                        <div className="h-px bg-green-100 my-3" />
                        <div className="flex items-center justify-between text-base">
                          <span className="font-semibold text-green-900">
                            Total payable
                          </span>
                          <span className="font-bold text-green-900">
                            R
                            {(
                              lessonsTotal +
                              (hasAnyLessons
                                ? paymentMethodFee + TRANSACTION_FEE
                                : 0)
                            ).toFixed(2)}
                          </span>
                        </div>
                      </div>

                      <FormError message={error} />
                      <FormSuccess message={success} />

                      <Button
                        type="submit"
                        className="w-full rounded-md bg-green-700 text-white hover:bg-green-600 transition-colors"
                        disabled={isPending}
                      >
                        Review Payment
                      </Button>
                    </div>

                    <CustomAlertDialog
                      open={open}
                      onClose={closeDialog}
                      loading={loading}
                    >
                      <div className="mt-4">
                        <div className="w-full overflow-x-auto">
                          <table className="min-w-[640px] w-full border-collapse border border-gray-200 text-sm">
                            <thead>
                              <tr className="bg-green-50 text-slate-700">
                                <th className="border border-gray-200 px-4 py-2 text-left">
                                  Student - Subject
                                </th>
                                <th className="border border-gray-200 px-4 py-2 text-left">
                                  Duration
                                </th>
                                <th className="border border-gray-200 px-4 py-2 text-left">
                                  Unit Price (R)
                                </th>
                                <th className="border border-gray-200 px-4 py-2 text-left">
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
                                  special_case?: string;
                                  price_per_hour?: number;
                                }) => {
                                  const no_hours =
                                    Number(form.watch(cls.membership.id)) || 0;
                                  const unitPrice = getPricePerHour(cls);
                                  const specialCaseLabel =
                                    getSpecialCaseLabel(cls);
                                  return (
                                    <tr key={cls.membership.id}>
                                      <td className="border border-gray-200 px-4 py-2 whitespace-nowrap">
                                        {cls.student_name} - {cls.subject_label}
                                        {specialCaseLabel
                                          ? ` (${specialCaseLabel})`
                                          : ""}
                                      </td>
                                      <td className="border border-gray-200 px-4 py-2 whitespace-nowrap">
                                        Hours: {no_hours}
                                      </td>
                                      <td className="border border-gray-200 px-4 py-2">
                                        R{unitPrice.toFixed(2)}/hr
                                      </td>
                                      <td className="border border-gray-200 px-4 py-2">
                                        R{(no_hours * unitPrice).toFixed(2)}
                                      </td>
                                    </tr>
                                  );
                                },
                              )}
                            </tbody>
                          </table>
                        </div>

                        <div className="mt-4 rounded-lg border bg-green-50/70 p-4 text-sm">
                          <div className="flex items-center justify-between text-slate-600">
                            <span>Lessons total</span>
                            <span className="font-semibold text-slate-900">
                              R{lessonsTotal.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-slate-600 mt-2">
                            <span>Payment method fee (3.5%)</span>
                            <span className="font-semibold text-slate-900">
                              R{paymentMethodFee.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-slate-600 mt-2">
                            <span>Transaction fee</span>
                            <span className="font-semibold text-slate-900">
                              R{TRANSACTION_FEE.toFixed(2)}
                            </span>
                          </div>
                          <div className="h-px bg-green-100 my-3" />
                          <div className="flex items-center justify-between text-base">
                            <span className="font-semibold text-green-900">
                              Total payable
                            </span>
                            <span className="font-bold text-green-900">
                              R
                              {(
                                lessonsTotal +
                                (hasAnyLessons
                                  ? paymentMethodFee + TRANSACTION_FEE
                                  : 0)
                              ).toFixed(2)}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                          <Button
                            type="submit"
                            className="w-full rounded-md bg-blue-600 hover:bg-blue-500"
                            disabled={isPending || loading}
                            onClick={async () => {
                              await form.handleSubmit(onSubmit)();
                            }}
                          >
                            {isPending || loading
                              ? "Processing payment..."
                              : "Confirm Payment"}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            className="w-full border-green-600 text-green-700 hover:bg-green-50"
                            onClick={closeDialog}
                            disabled={isPending || loading}
                          >
                            Close
                          </Button>
                        </div>
                      </div>
                    </CustomAlertDialog>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500">Loading...</p>
        </div>
      )}
    </div>
  );
}
