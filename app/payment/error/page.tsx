"use client";

import { Suspense } from "react";

import PaymentFailure from "@/components/tradesafe/PaymentFailure";

export default function Page() {
  return (
    <Suspense>
      <PaymentFailure />
    </Suspense>
  );
}
