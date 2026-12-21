import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <nav className="bg-neutral-950 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-2xl font-extrabold tracking-tight">
            <span className="text-amber-400">Auto</span>Market
          </Link>

          <div className="flex items-center space-x-6">
            {user ? (
              <>
                <span className="text-sm text-neutral-400 hidden sm:block">{user.email}</span>
                <Link href="/orders" className="text-sm font-medium text-neutral-200 hover:text-amber-400 transition">My Orders</Link>
                <Link href="/dashboard" className="text-sm font-medium text-neutral-200 hover:text-amber-400 transition">Dashboard</Link>
                <form action="/api/logout" method="POST">
                  <button type="submit" className="text-sm font-medium text-red-400 hover:text-red-300 bg-red-950/50 px-4 py-2 rounded-lg transition">
                    Log Out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-neutral-200 hover:text-amber-400 transition">Log In</Link>
                <Link href="/signup" className="text-sm font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 px-4 py-2 rounded-lg transition">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}