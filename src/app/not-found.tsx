import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[75vh] bg-[#FAF8F5] text-[#1E1E1E] flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full rounded-2xl border border-neutral-200 bg-white p-8 sm:p-10 text-center">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#B85D68]/10 text-[#9B4752]">
          <Compass className="h-6 w-6" />
        </div>

        <p className="text-xs uppercase tracking-[0.25em] text-[#C87D6B] mb-2">
          404 — Page Not Found
        </p>

        <h1 className="font-editorial text-4xl text-[#1E1E1E] mb-3">
          This page could not be found
        </h1>

        <p className="text-sm text-neutral-600 leading-relaxed mb-8">
          The page or link you followed may have moved or no longer exists. Head back home or explore available salon services.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E1E1E] px-6 py-3 text-xs uppercase tracking-[0.18em] text-white hover:bg-[#C87D6B] transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-neutral-300 px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#1E1E1E] hover:border-[#C87D6B] hover:text-[#C87D6B] transition"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </main>
  );
}