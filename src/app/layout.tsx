import type { Metadata } from "next";
import { Suspense } from "react";
import Footer from "@/components/footer";
import AuthNavbar from "@/components/AuthNavbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cartwell",
  description: "Everyday essentials and thoughtful finds at Cartwell.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Suspense
          fallback={
            <div className="h-[68px] border-b border-stone-200 bg-white" aria-hidden="true" />
          }
        >
          <AuthNavbar />
        </Suspense>

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
