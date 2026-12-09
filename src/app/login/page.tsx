"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (!result) {
        setErrorMessage("Login failed. Please try again.");
        setIsLoading(false);
        return;
      }

      if (result.error === "CredentialsSignin") {
        setErrorMessage("Incorrect email or password.");
        setIsLoading(false);
        return;
      }

      if (result.error) {
        setErrorMessage("Login is temporarily unavailable. Please try again later.");
        setIsLoading(false);
        return;
      }

      router.push("/");
    } catch {
      setErrorMessage("Login failed. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-150px)] items-center justify-center bg-stone-50 px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <h1 className="text-3xl font-bold text-stone-900">Login</h1>
        <p className="mt-2 text-stone-600">Enter your account details.</p>

        <div className="mt-6">
          <label htmlFor="email" className="block text-sm font-medium text-stone-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter email"
            className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        <div className="mt-4">
          <label htmlFor="password" className="block text-sm font-medium text-stone-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
            className="mt-2 w-full rounded-lg border border-stone-300 px-4 py-2.5 text-stone-900 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 w-full rounded-lg bg-teal-700 px-6 py-2.5 font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-teal-400"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>

        {errorMessage && (
          <p className="mt-4 text-center text-sm text-red-600">
            {errorMessage}
          </p>
        )}

        <p className="mt-5 text-center text-sm text-stone-600">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-teal-700 hover:text-teal-800 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </main>
  );
}