"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({ isLoggedIn }: { isLoggedIn: boolean }) {
    const currentPath = usePathname();

    const activeClass = "rounded-lg bg-teal-50 px-3 py-2 font-semibold text-teal-800";

    const inactiveClass = "rounded-lg px-3 py-2 text-stone-600 transition hover:bg-stone-100 hover:text-stone-900";

    return (
        <nav className="sticky top-0 z-10 border-b border-stone-200 bg-white px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link href="/" className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-stone-900 hover:text-teal-800">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 120 120"
                        className="h-7 w-7 shrink-0"
                        aria-hidden="true"
                    >
                        <rect width="120" height="120" rx="24" fill="#0F766E" />
                        <path d="M28 38h64l-8 44H36l-8-44Z" fill="#FFFFFF" />
                        <path d="M44 38a16 16 0 0 1 32 0" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
                        <circle cx="48" cy="86" r="5" fill="#0F766E" />
                        <circle cx="72" cy="86" r="5" fill="#0F766E" />
                    </svg>
                    <span>Cartwell</span>
                </Link>

                <div className="flex flex-wrap items-center gap-1 text-sm font-medium sm:justify-end">
                    <Link href="/" className={currentPath === "/" ? activeClass : inactiveClass}>Home</Link>
                    <Link href="/products" className={currentPath.startsWith("/products") ? activeClass : inactiveClass}>Products</Link>
                    <Link href="/categories" className={currentPath === "/categories" ? activeClass : inactiveClass}>Categories</Link>
                    <Link href="/contact" className={currentPath === "/contact" ? activeClass : inactiveClass}>Contact</Link>
                    <Link href="/cart" className={currentPath === "/cart" ? activeClass : inactiveClass}>Cart</Link>
                    <Link href="/wishlist" className={currentPath === "/wishlist" ? activeClass : inactiveClass}>Wishlist</Link>
                    {isLoggedIn ? (
                        <Link href="/orders" className={currentPath === "/orders" ? activeClass : inactiveClass}>My Orders</Link>
                    ) : (
                        <>
                            <Link href="/login" className={currentPath === "/login" ? activeClass : inactiveClass}>Login</Link>
                            <Link href="/register" className={currentPath === "/register" ? activeClass : inactiveClass}>Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
