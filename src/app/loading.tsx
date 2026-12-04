import React from "react";
import { Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[70vh] bg-[#FAF8F5] text-[#1E1E1E] flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center text-center max-w-sm">
        <div className="h-12 w-12 rounded-full border border-[#D4A5A5] bg-white flex items-center justify-center mb-5 shadow-xs">
          <Sparkles className="h-5 w-5 text-[#C87D6B] animate-pulse" />
        </div>

        <p className="text-xs uppercase tracking-[0.26em] text-[#C87D6B] mb-2">
          SalonBook
        </p>

        <div className="h-1.5 w-40 rounded-full bg-neutral-200 overflow-hidden mb-3">
          <div className="h-full w-1/2 rounded-full bg-[#1E1E1E] animate-pulse" />
        </div>

        <p className="text-sm text-neutral-500">
          Preparing your experience...
        </p>
      </div>
    </div>
  );
}