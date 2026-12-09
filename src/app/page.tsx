import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="rounded-2xl border border-teal-900/10 bg-teal-800 px-6 py-14 text-white sm:px-12 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-200">
              Your next favorite is here
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">
              Welcome to Cartwell
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-teal-50 sm:text-lg">
              Discover everyday essentials and thoughtful finds, all in one place.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-teal-900 hover:bg-stone-100"
              >
                Explore Products
              </Link>
              <Link
                href="/categories"
                className="rounded-lg border border-white/35 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
                Shop your way
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                A little something for everyone
              </h2>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800"
            >
              <span>View all categories</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <Link
              href="/products?category=electronics"
              className="rounded-xl border border-stone-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-sm"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-teal-700"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-bold text-stone-900">Electronics</h3>
              <p className="mt-1.5 text-sm leading-6 text-stone-600">
                Find handy tech for your everyday life.
              </p>
            </Link>
            <Link
              href="/products?category=clothing"
              className="rounded-xl border border-stone-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-sm"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-teal-700"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-bold text-stone-900">Clothing</h3>
              <p className="mt-1.5 text-sm leading-6 text-stone-600">
                Explore comfortable styles for every day.
              </p>
            </Link>
            <Link
              href="/products?category=accessories"
              className="rounded-xl border border-stone-200 bg-white p-6 transition hover:border-teal-300 hover:shadow-sm"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-teal-700"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-bold text-stone-900">Accessories</h3>
              <p className="mt-1.5 text-sm leading-6 text-stone-600">
                Complete your look with the little details.
              </p>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
