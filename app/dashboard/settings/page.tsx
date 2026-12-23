import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import EditStoreForm from "@/app/components/EditStoreForm";

export default async function StoreSettingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const dealer = await prisma.dealer.findUnique({
    where: { userId: user.id },
  });

  if (!dealer) redirect("/dashboard");

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">የንግድ ስም ቅንብሮች</h1>
      <div className="bg-[#111214] p-6 rounded-2xl border border-white/10">
        <EditStoreForm dealer={dealer} />
      </div>
    </div>
  );
}