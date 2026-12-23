import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import ApproveDealerButtons from "@/app/components/ApproveDealerButtons";

const ADMIN_EMAIL = "fikir123@gmail.com"; // <-- change to your email

export default async function AdminDealersPage() {
  const user = await getCurrentUser();

  if (!user || user.email !== ADMIN_EMAIL) {
    redirect("/");
  }

  const dealers = await prisma.dealer.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: true },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">ነጋዴዎችን ማረጋገጥ</h1>

      <div className="bg-[#111214] rounded-2xl border border-white/10 p-4 sm:p-6">
        {dealers.length === 0 ? (
          <p className="text-white/50">ምንም ነጋዴ የለም።</p>
        ) : (
          <div className="space-y-4">
            {dealers.map((dealer: any) => (
              <div
                key={dealer.id}
                className="border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row justify-between gap-4"
              >
                <div>
                  <h3 className="text-white font-bold text-lg">{dealer.storeName}</h3>
                  <p className="text-white/50 text-sm">{dealer.user.email}</p>
                  <p className="text-white/50 text-sm">📞 {dealer.phone || "—"}</p>
                  <p className="text-white/50 text-sm">📍 {dealer.location || "—"}</p>
                  <p className="text-white/30 text-xs mt-1">
                    {new Date(dealer.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex sm:flex-col gap-2 items-start">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-full ${
                      dealer.status === "APPROVED"
                        ? "bg-[#C6F432] text-black"
                        : dealer.status === "PENDING"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {dealer.status}
                  </span>
                  <ApproveDealerButtons dealerId={dealer.id} status={dealer.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}