import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import AddCarForm from "../../components/AddCarForm";
export const instant = false;

export default async function AddCarPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const dealer = await prisma.dealer.findUnique({
    where: { userId: user.id },
  });

  if (!dealer) redirect("/dashboard");

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-slate-900">Add a New Car</h1>
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
        <AddCarForm />
      </div>
    </div>
  );
}