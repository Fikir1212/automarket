import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import BecomeVendorForm from "../components/BecomeVendorForm";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  // 1. Get the vendor profile AND all their products
  const vendor = await prisma.vendor.findUnique({
    where: { userId: user.id },
    include: {
      products: true, // <--- This tells Prisma to fetch the products too!
    },
  });

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-black">Dashboard</h1>
      
      {vendor ? (
        <div className="bg-white p-6 rounded shadow border">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-bold text-black">Welcome to {vendor.storeName}</h2>
              <p className="text-gray-600 text-sm">Manage your products here.</p>
            </div>
            <Link href="/dashboard/products" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Add a Product
            </Link>
          </div>

          {/* 2. Display the products */}
          <h3 className="text-lg font-semibold text-black mb-4 border-t pt-4">Your Products</h3>
          
          {vendor.products.length === 0 ? (
            <p className="text-gray-500 text-sm">You haven't added any products yet.</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {vendor.products.map((product) => (
                <li key={product.id} className="border p-4 rounded flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-black">{product.name}</h4>
                    <p className="text-gray-500 text-sm">{product.description}</p>
                  </div>
                  <div className="text-right">
                    {/* 3. Convert cents back to dollars for display */}
                    <p className="font-bold text-black">${(product.price / 100).toFixed(2)}</p>
                    <p className="text-sm text-gray-500">{product.stock} in stock</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="bg-white p-6 rounded shadow border max-w-md">
          <h2 className="text-xl font-bold text-black mb-4">Become a Vendor</h2>
          <p className="text-gray-600 mb-6 text-sm">You are currently a customer. Create a store to start selling!</p>
          <BecomeVendorForm />
        </div>
      )}
    </div>
  );
}