import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import AddProductForm from "../../components/AddProductForm";

export default async function AddProductPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const vendor = await prisma.vendor.findUnique({
    where: { userId: user.id },
  });

  if (!vendor) redirect("/dashboard");

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-black">Add a New Product</h1>
      <div className="bg-white p-6 rounded shadow border">
        <AddProductForm />
      </div>
    </div>
  );
}