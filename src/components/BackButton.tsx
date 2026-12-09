"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="mt-6 rounded-lg bg-stone-900 px-4 py-2 font-semibold text-white transition hover:bg-stone-800"
    >
      Back to Previous Page
    </button>
  );
}
