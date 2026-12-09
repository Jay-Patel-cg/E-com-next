"use client";

import { useRouter } from "next/navigation";

export default function ContactAction() {
  const router = useRouter();

  function handleSubmit() {
    router.push("/");
  }

  return (
    <button
      type="button"
      onClick={handleSubmit}
      className="mt-6 rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white transition hover:bg-teal-800"
    >
      Submit and Return Home
    </button>
  );
}
