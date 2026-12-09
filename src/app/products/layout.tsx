
import Link from "next/link";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categoryNames = [
    "Electronics",
    "Clothing",
    "Accessories",
    "Home & Kitchen",
    "Books",
    "Sports & Outdoors",
  ];
  const categories = [
    { name: "All Categories", href: "/products" },
    ...categoryNames.map((name) => ({
      name,
      href: `/products?category=${encodeURIComponent(name)}`,
    })),
  ];

  const brands = [
    { name: "Apple", href: "/products?brand=apple" },
    { name: "Samsung", href: "/products?brand=samsung" },
    { name: "Sony", href: "/products?brand=sony" },
  ];

  const priceRanges = ["Under ₹1,000", "₹1,000 - ₹5,000", "Above ₹5,000"];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
          Cartwell collection
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900">
          Our Products
        </h1>
        <p className="mt-2 text-stone-600">
          Explore our latest collection.
        </p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 self-start rounded-xl border border-stone-200 bg-white p-5 lg:sticky lg:top-24 lg:w-64">
          <div className="mb-5">
            <h2 className="text-base font-bold text-stone-900">Browse & refine</h2>
            <p className="mt-1 text-sm text-stone-500">Explore the collection</p>
          </div>

          <div className="border-t border-stone-100 pt-5">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
              Categories
            </h3>
            <div className="space-y-1">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={category.href}
                  className="group flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-stone-600 transition hover:bg-teal-50 hover:text-teal-800"
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-stone-300 group-hover:bg-teal-700"
                    />
                    {category.name}
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-stone-400 group-hover:text-teal-700"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-stone-100 pt-5">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
              Brands
            </h3>
            <div className="flex flex-wrap gap-2">
              {brands.map((brand) => (
                <Link
                  key={brand.name}
                  href={brand.href}
                  className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-stone-100 pt-5">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
              Price guide
            </h3>
            <div className="space-y-2">
              {priceRanges.map((priceRange) => (
                <p
                  key={priceRange}
                  className="rounded-lg bg-stone-50 px-3 py-2 text-sm text-stone-600"
                >
                  {priceRange}
                </p>
              ))}
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </section>
  );
}
