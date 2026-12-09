
"use client";

import { useState } from "react";
import useCartStore from "@/lib/cartStore";

type Props = {
  productId: string;
  productName: string;
  price: number;
  stock: number;
};

export default function AddToCart({
  productId,
  productName,
  price,
  stock,
}: Props) {
  const [added, setAdded] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  function handleAddToCart() {
    if (stock <= 0) {
      return;
    }

    addToCart({ productId, productName, price });
    setAdded(true);
  }

  const isOutOfStock = stock <= 0;

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={isOutOfStock}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-600"
      >
        {added && !isOutOfStock && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-4 w-4"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
        <span>
          {isOutOfStock ? "Out of Stock" : added ? "Added to Cart" : "Add to Cart"}
        </span>
      </button>

      {added && (
        <p className="mt-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
          {productName} added successfully!
        </p>
      )}
    </div>
  );
}
