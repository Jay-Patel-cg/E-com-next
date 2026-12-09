import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-stone-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-xl border border-stone-200 bg-white p-8">
        <h1 className="text-3xl font-bold text-stone-900">Contact</h1>
        <p className="mt-3 text-stone-600">
          Contact Cartwell customer support.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
