"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { BeatLoader } from "react-spinners";
import { useSearchParams } from "next/navigation";
import { FormError } from "@/components/custom/customFormError";
import { Suspense } from "react";
import { deleteTransaction } from "@/actions/delete-transaction";
import { ArrowLeft, AlertCircle } from "lucide-react";

export default function PaymentFailure() {
  const [error, setError] = useState<string | undefined>("");
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();

  const transactionId = searchParams?.get("transactionId");
  const onSubmit = useCallback(() => {
    if (!loading) return;

    if (!transactionId) {
      setError("Missing transactionId!");
      setLoading(false);
      return;
    }

    console.log("Cleaning up failed transaction:", transactionId);

    deleteTransaction(transactionId)
      .then((data) => {
        if (data.error) {
          setError(
            "Payment was cancelled, but we had an issue cleaning up. Please contact support.",
          );
        } else {
          setError("Payment was cancelled. Your transaction has been removed.");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error cleaning up transaction:", err);
        setError(
          "Payment was cancelled. Please contact support if you have any concerns.",
        );
        setLoading(false);
      });
  }, [transactionId, loading]);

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
                {loading ? "Processing" : "Payment Cancelled"}
              </h2>
              {!loading && <AlertCircle className="h-6 w-6 text-red-600" />}
            </div>

            <div className="space-y-4">
              {loading && (
                <div className="flex flex-col items-center justify-center py-6 space-y-4">
                  <p className="text-center text-slate-600">
                    Processing your cancelled payment...
                  </p>
                  <BeatLoader color="#15803d" />
                </div>
              )}

              {!loading && error && (
                <div className="space-y-4">
                  <div className="rounded-lg bg-red-50 p-4 border border-red-200">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                  <div className="rounded-lg bg-amber-50 p-4 border border-amber-200">
                    <p className="text-sm text-amber-700">
                      If you believe this is an error or have any questions,
                      please contact our support team.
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
                  href="/parents/pay"
                  className="flex items-center justify-center"
                >
                  <span>Try Again</span>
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
