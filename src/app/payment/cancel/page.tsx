
import Link from "next/link";
import { XCircle, ArrowLeft, CreditCard } from "lucide-react";

export default function PaymentCancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F9F9F9] px-4 py-16">
      <div className="w-full max-w-lg rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
          <XCircle className="h-12 w-12 text-[#C87D6B]" />
        </div>

        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#C87D6B]">
          Checkout Cancelled
        </p>

        <h1 className="text-3xl font-semibold text-[#1E1E1E]">
          Payment Not Completed
        </h1>

        <p className="mt-4 leading-7 text-gray-500">
          You cancelled the Stripe checkout process.
          No payment has been completed.
        </p>

        <p className="mt-3 text-sm text-gray-400">
          Don&apos;t worry! Your confirmed appointment is still available.
          You can return to your appointments and try paying again.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/dashboard/customer/appointments"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C87D6B] px-6 py-3 font-medium text-white transition hover:bg-[#b56c5b]"
          >
            <CreditCard size={18} />
            Return to My Appointments
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-6 py-3 font-medium text-gray-600 transition hover:bg-gray-50"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
