"use client";

import { useState } from "react";
import Link from "next/link";
import AddToCart from "@/components/Cart";
import useWishlistStore from "@/lib/wishlistStore";

export type ProductItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  stock: number;
};

type Props = {
  products: ProductItem[];
  initialCategory: string;
};

export default function ProductSearch({ products, initialCategory }: Props) {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortOption, setSortOption] = useState("default");
  const wishlistItems = useWishlistStore((state) => state.items);
  const addToWishlist = useWishlistStore((state) => state.addToWishlist);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );

  const categories = Array.from(
    new Set(products.map((product) => product.category).filter(Boolean))
  );

  const matchingProducts = products.filter((product) => {
    const matchesName = product.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesName && matchesCategory;
  });

  const sortedProducts = [...matchingProducts].sort((first, second) => {
    if (sortOption === "price-low-high") {
      return first.price - second.price;
    }

    if (sortOption === "price-high-low") {
      return second.price - first.price;
    }

    if (sortOption === "name-a-z") {
      return first.name.localeCompare(second.name);
    }

    if (sortOption === "name-z-a") {
      return second.name.localeCompare(first.name);
    }

    return 0;
  });

  return (
    <>
      <div className="mb-6 grid gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label
            htmlFor="product-search"
            className="mb-1.5 block text-sm font-semibold text-stone-700"
          >
            Search products
          </label>
          <div className="relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="product-search"
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search by product name"
              className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="product-category"
            className="mb-1.5 block text-sm font-semibold text-stone-700"
          >
            Category
          </label>
          <select
            id="product-category"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="product-sort"
            className="mb-1.5 block text-sm font-semibold text-stone-700"
          >
            Sort Products
          </label>
          <select
            id="product-sort"
            value={sortOption}
            onChange={(event) => setSortOption(event.target.value)}
            className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
          >
            <option value="default">Default</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
            <option value="name-a-z">Name: A to Z</option>
            <option value="name-z-a">Name: Z to A</option>
          </select>
        </div>
      </div>

      {products.length === 0 ? (
        <p className="rounded-xl border border-stone-200 bg-white p-8 text-center text-stone-600">
          No products are available right now.
        </p>
      ) : matchingProducts.length === 0 ? (
        <p className="rounded-xl border border-stone-200 bg-white p-8 text-center text-stone-600">
          No products found.
        </p>
      ) : (
        <>
          <div className="mb-4 flex items-center justify-between text-sm text-stone-500">
            <p>
              Showing <span className="font-semibold text-stone-800">{sortedProducts.length}</span>{" "}
              {sortedProducts.length === 1 ? "product" : "products"}
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sortedProducts.map((product) => {
            const isSaved = wishlistItems.some(
              (item) => item.productId === product.id
            );

            return (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition hover:border-stone-300 hover:shadow-md"
            >
              <div className="flex h-40 items-center justify-center border-b border-stone-100 bg-stone-100">
                <span className="flex h-16 w-16 items-center justify-center rounded-xl border border-stone-200 bg-white text-2xl font-bold text-teal-800">
                  {product.name.slice(0, 1).toUpperCase()}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="w-fit rounded-md bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                  {product.category}
                </p>

                <h2 className="mt-3 text-lg font-bold text-stone-900">
                  <Link
                    href={`/products/${product.id}`}
                    className="hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    {product.name}
                  </Link>
                </h2>

                <p className="mt-2 line-clamp-3 min-h-[4.25rem] text-sm leading-6 text-stone-600">
                  {product.description}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-lg font-bold text-stone-900">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                      product.stock > 0
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="mt-auto pt-4">
                  <AddToCart
                    productId={product.id}
                    productName={product.name}
                    price={product.price}
                    stock={product.stock}
                  />
                  <button
                    type="button"
                    aria-label={`${
                      isSaved ? "Remove" : "Add"
                    } ${product.name} ${isSaved ? "from" : "to"} wishlist`}
                    onClick={() => {
                      if (isSaved) {
                        removeFromWishlist(product.id);
                      } else {
                        addToWishlist({
                          productId: product.id,
                          productName: product.name,
                          price: product.price,
                        });
                      }
                    }}
                    className={`mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                      isSaved
                        ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                        : "border-stone-300 bg-white text-stone-700 hover:border-stone-400 hover:bg-stone-50"
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill={isSaved ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4"
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                    <span>{isSaved ? "Saved to Wishlist" : "Add to Wishlist"}</span>
                  </button>
                </div>
              </div>
            </article>
            );
          })}
          </div>
        </>
      )}
    </>
  );
}
