import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

const ADMIN_EMAIL = "fikir123@gmail.com"; // <-- change to your email

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <nav className="bg-[#0B0B0C] border-b border-white/10 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-2">
          <Link href="/" className="text-xl sm:text-2xl font-extrabold tracking-tight shrink-0">
            <span className="text-[#C6F432]">Auto</span>Market
          </Link>

          <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto">
            {user ? (
              <>
                <span className="text-xs text-white/50 hidden lg:block">{user.email}</span>
                {user.email === ADMIN_EMAIL && (
                  <Link
                    href="/admin/dealers"
                    className="text-xs sm:text-sm font-medium text-[#C6F432] hover:underline whitespace-nowrap"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  className="text-xs sm:text-sm font-medium text-white/80 hover:text-[#C6F432] transition whitespace-nowrap"
                >
                  መኪና ሽጥ
                </Link>
                <form action="/api/logout" method="POST">
                  <button
                    type="submit"
                    className="text-xs sm:text-sm font-medium text-red-400 hover:text-red-300 bg-red-950/50 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg transition whitespace-nowrap"
                  >
                    Log Out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-xs sm:text-sm font-medium text-white/80 hover:text-[#C6F432] transition whitespace-nowrap"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="text-xs sm:text-sm font-semibold text-black bg-[#C6F432] hover:bg-[#d4ff4d] px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg transition whitespace-nowrap"
                >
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