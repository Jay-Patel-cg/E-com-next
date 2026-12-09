"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import useCartStore from "@/lib/cartStore";

function subscribeToHydration(onStoreChange: () => void) {
  return (
    useCartStore.persist?.onFinishHydration(() => onStoreChange()) ?? (() => {})
  );
}

function getHydrationState() {
  return useCartStore.persist?.hasHydrated() ?? false;
}

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationState,
    () => false
  );

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-stone-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-3xl font-bold text-stone-900">Your Cart</h1>

        {!hasHydrated ? (
          <p className="rounded-xl border border-stone-200 bg-white p-5 text-stone-600">
            Loading your cart...
          </p>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-white p-8 text-center">
            <p className="text-lg text-stone-600">Your cart is empty.</p>
            <Link
              href="/products"
              className="mt-5 inline-block rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {items.map((item) => (
                <article
                  key={item.productId}
                  className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h2 className="text-lg font-semibold text-stone-900">
                      {item.productName}
                    </h2>
                    <p className="mt-1 text-stone-600">
                      Price: ₹{item.price.toLocaleString("en-IN")}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="text-stone-600">Quantity:</span>
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.productId)}
                        aria-label={`Decrease ${item.productName} quantity`}
                        className="rounded-md border border-stone-300 px-3 py-1 text-stone-700 hover:bg-stone-100"
                      >
                        -
                      </button>
                      <span className="font-medium text-stone-900">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.productId)}
                        aria-label={`Increase ${item.productName} quantity`}
                        className="rounded-md border border-stone-300 px-3 py-1 text-stone-700 hover:bg-stone-100"
                      >
                        +
                      </button>
                    </div>
                    <p className="mt-1 font-medium text-stone-900">
                      Subtotal: ₹
                      {(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-stone-200 bg-white p-5">
              <p className="text-xl font-bold text-stone-900">
                Total: ₹{total.toLocaleString("en-IN")}
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-lg border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Clear Cart
                </button>
                <Link
                  href="/checkout"
                  className="rounded-lg bg-teal-700 px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
