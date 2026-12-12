import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

export default async function Navbar() {
  // This runs on the server and reads the cookie!
  const user = await getCurrentUser();

  return (
    <nav className="flex items-center justify-between p-4 bg-gray-900 text-white">
      <div className="text-xl font-bold">
        <Link href="/">MultiVendor Shop</Link>
      </div>

      <div className="flex gap-4 items-center">
        {user ? (
          // If user is logged in
          <>
            <span className="text-sm text-gray-300">{user.email}</span>
               <Link href="/orders" className="hover:text-gray-300">My Orders</Link>
            <Link href="/dashboard" className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
              Dashboard
            </Link>
            <form action="/api/logout" method="POST">
              <button type="submit" className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">
                Log Out
              </button>
            </form>
          </>
        ) : (
          // If user is a guest
          <>
            <Link href="/login" className="hover:text-gray-300">Log In</Link>
            <Link href="/signup" className="bg-green-600 px-4 py-2 rounded hover:bg-green-700">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}