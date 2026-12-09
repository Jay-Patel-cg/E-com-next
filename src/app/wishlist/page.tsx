"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import useCartStore from "@/lib/cartStore";
import useWishlistStore from "@/lib/wishlistStore";

function subscribeToHydration(onStoreChange: () => void) {
  return (
    useWishlistStore.persist?.onFinishHydration(() => onStoreChange()) ??
    (() => {})
  );
}

function getHydrationState() {
  return useWishlistStore.persist?.hasHydrated() ?? false;
}

export default function WishlistPage() {
  const items = useWishlistStore((state) => state.items);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );
  const addToCart = useCartStore((state) => state.addToCart);
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationState,
    () => false
  );

  return (
    <main className="min-h-screen bg-stone-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold text-stone-900">Wishlist</h1>

        {!hasHydrated ? (
          <p className="rounded-xl border border-stone-200 bg-white p-5 text-stone-600">
            Loading your wishlist...
          </p>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-white p-8 text-center">
            <p className="text-lg text-stone-600">Your wishlist is empty.</p>
            <Link
              href="/products"
              className="mt-5 inline-block rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <article
                key={item.productId}
                className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <Link
                    href={`/products/${item.productId}`}
                    className="text-lg font-semibold text-stone-900 hover:text-teal-700"
                  >
                    {item.productName}
                  </Link>
                  <p className="mt-1 text-stone-600">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({
                        productId: item.productId,
                        productName: item.productName,
                        price: item.price,
                      });
                      removeFromWishlist(item.productId);
                    }}
                    className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
                  >
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.productId)}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
