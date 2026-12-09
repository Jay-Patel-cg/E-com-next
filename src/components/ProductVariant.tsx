"use client";

import { useState } from "react";

type Props = {
  variants: string[];
};

export default function Size({ variants }: Props) {
  const [select, setSelect] = useState("Medium");

  const sizes = ["Small", "Medium", "Large", "XL"];

  return (
    <div className="mt-3">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-stone-700">
          Choose your size
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => setSelect(size)}
            className={`min-w-14 rounded-lg border px-4 py-2.5 text-sm font-semibold transition
              ${
                select === size
                  ? "border-teal-700 bg-teal-700 text-white"
                  : "border-stone-300 bg-white text-stone-700 hover:border-teal-600 hover:bg-teal-50"
              }`}
          >
            {size}
          </button>
        ))}
      </div>

      <p className="mt-3 text-xs text-stone-500">
        Select your preferred size before adding to cart
      </p>
    </div>
  );
}
