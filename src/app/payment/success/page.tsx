
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F9F9F9] px-4 py-16">
      <div className="w-full max-w-lg rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>

        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#C87D6B]">
          Payment Submitted
        </p>

        <h1 className="text-3xl font-semibold text-[#1E1E1E]">
          Thank You!
        </h1>

        <p className="mt-4 leading-7 text-gray-500">
          Thank you for completing your payment.
          Stripe has returned you to SalonBook.
        </p>

        <p className="mt-3 text-sm text-gray-500">
          Your payment confirmation is being processed securely.
          Your appointment payment status will be updated
          after our server verifies the Stripe payment notification.
        </p>

        {!sessionId && (
          <p className="mt-3 text-sm text-amber-600">
            We could not find the checkout session reference.
            Please check your appointment payment status.
          </p>
        )}

        <Link
          href="/dashboard/customer/appointments"
          className="mt-8 inline-flex w-full items-center justify-center rounded-lg bg-[#C87D6B] px-6 py-3 font-medium text-white transition hover:bg-[#b56c5b]"
        >
          View My Appointments
        </Link>
      </div>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#F9F9F9]">
          <Loader2 className="h-8 w-8 animate-spin text-[#C87D6B]" />
        </main>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
