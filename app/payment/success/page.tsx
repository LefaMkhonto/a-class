"use client";

import { Suspense } from "react";

import PaymentSuccess from "@/components/tradesafe/PaymentSuccess";

export default function Page() {
  return (
    <Suspense>
      <PaymentSuccess />
    </Suspense>
  );
}
