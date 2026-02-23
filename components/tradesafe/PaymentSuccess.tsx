"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { BeatLoader } from "react-spinners";
import { useSearchParams } from "next/navigation";
import { FormSuccess } from "@/components/custom/customFormSuccess";
import { FormError } from "@/components/custom/customFormError";
import { Suspense } from "react";
import { processPaymentSuccess } from "@/actions/process-payment-success";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function PaymentSuccess() {
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [transactionType, setTransactionType] = useState<
    "LESSON_PAYMENT" | "TUTOR_PAYOUT" | undefined
  >(undefined);
  const searchParams = useSearchParams();

  const transactionId = searchParams?.get("transactionId");
  const onSubmit = useCallback(() => {
    if (success || error) return;

    if (!transactionId) {
      setError("Missing transactionId!");
      return;
    }

    console.log("Processing transaction:", transactionId);

    processPaymentSuccess(transactionId)
      .then((data) => {
        if (
          data.transactionType === "TUTOR_PAYOUT" ||
          data.transactionType === "LESSON_PAYMENT"
        ) {
          setTransactionType(data.transactionType);
        }

        if ("error" in data && data.error) {
          setError(data.error);
          setSuccess(undefined);
          return;
        }

        if (data.success) {
          if (data.transactionType === "TUTOR_PAYOUT") {
            setSuccess("Tutor payout processed successfully.");
          } else {
            setSuccess(
              "Payment processed successfully! Your lessons have been added.",
            );
          }
          setError(undefined);
          return;
        }

        setError("Unexpected response from server");
        setSuccess(undefined);
      })
      .catch((err) => {
        console.error("Error processing payment:", err);
        setError("Something went wrong while processing your payment");
        setSuccess(undefined);
      });
  }, [transactionId, success, error]);

  useEffect(() => {
    onSubmit();
  }, [onSubmit]);

  return (
    <Suspense>
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="rounded-xl border bg-white p-6 shadow-lg space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">
                {!success && !error ? "Processing Payment" : "Payment Status"}
              </h2>
              {success && <CheckCircle2 className="h-6 w-6 text-green-600" />}
            </div>

            <div className="space-y-4">
              {!success && !error && (
                <div className="flex flex-col items-center justify-center py-6 space-y-4">
                  <p className="text-center text-slate-600">
                    Processing your payment and adding lessons to your
                    account...
                  </p>
                  <BeatLoader color="#15803d" />
                </div>
              )}

              {error && (
                <div className="space-y-4">
                  <FormError message={error} />
                  <div className="rounded-lg bg-red-50 p-4 border border-red-200">
                    <p className="text-sm text-red-700">
                      Your payment was received but we encountered an issue
                      processing your lessons. Please contact support if this
                      persists.
                    </p>
                  </div>
                </div>
              )}

              {success && (
                <div className="space-y-4">
                  <FormSuccess message={success} />
                  <div className="rounded-lg bg-green-50 p-4 border border-green-200">
                    <p className="text-sm text-green-700">
                      {transactionType === "TUTOR_PAYOUT"
                        ? "Tutor payouts are now recorded."
                        : "Your lessons are now active. You can view them in your account dashboard."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t">
              <Button
                className="w-full bg-green-700 text-white hover:bg-green-600 transition-colors"
                asChild
              >
                <Link
                  href={
                    transactionType === "TUTOR_PAYOUT"
                      ? "/admin/classes"
                      : "/parents/pay"
                  }
                  className="flex items-center justify-center"
                >
                  <span>
                    {transactionType === "TUTOR_PAYOUT"
                      ? "Back to Admin"
                      : "Back to Lessons"}
                  </span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="w-full border-green-200 text-green-700 hover:bg-green-50"
                asChild
              >
                <Link href="/" className="flex items-center justify-center">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Home
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Suspense>
  );
}
