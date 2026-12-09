"use client";

import { useState } from "react";

type Props = {
  productId: string;
};

export default function ReviewForm({ productId }: Props) {
  const [rating, setRating] = useState("5");
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function submitReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch(`/api/products/${productId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: Number(rating), text }),
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Could not save your review.");
        return;
      }

      window.location.reload();
    } catch {
      setMessage("Could not connect to the store. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={submitReview} className="mt-5 space-y-4">
      <label className="block text-sm font-medium text-stone-700">
        Rating
        <select
          value={rating}
          onChange={(event) => setRating(event.target.value)}
          className="mt-1 block w-full rounded-lg border border-stone-300 bg-white p-3 text-stone-900 outline-none focus:border-teal-700"
        >
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Good</option>
          <option value="3">3 - Average</option>
          <option value="2">2 - Poor</option>
          <option value="1">1 - Very poor</option>
        </select>
      </label>

      <label className="block text-sm font-medium text-stone-700">
        Your review
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={1000}
          required
          rows={4}
          className="mt-1 block w-full rounded-lg border border-stone-300 p-3 text-stone-900 outline-none focus:border-teal-700"
        />
      </label>

      <button
        type="submit"
        disabled={isLoading}
        className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:opacity-60"
      >
        {isLoading ? "Saving..." : "Submit Review"}
      </button>
      {message && <p className="text-sm text-red-600">{message}</p>}
    </form>
  );
}
