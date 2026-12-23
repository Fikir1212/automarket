import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import EditCarForm from "@/app/components/EditCarForm";

export default async function EditCarPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;

  const car = await prisma.car.findUnique({
    where: { id },
    include: { dealer: true },
  });

  if (!car) notFound();
  if (car.dealer.userId !== user.id) redirect("/dashboard");

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">መኪና አርትዕ</h1>
      <div className="bg-[#111214] p-6 rounded-2xl border border-white/10">
        <EditCarForm car={car} />
      </div>
    </div>
  );
}