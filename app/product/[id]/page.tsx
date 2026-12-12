import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import BuyButton from "../../components/BuyButton";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  // 1. Await the params (Next.js 15 fix)
  const resolvedParams = await params;

  // 2. Fetch the product
  const product = await prisma.product.findUnique({
    where: { id: resolvedParams.id },
    include: { vendor: true },
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="p-8 max-w-4xl mx-auto bg-gray-50 min-h-screen">
      <Link href="/" className="text-blue-600 hover:underline mb-6 inline-block">
        &larr; Back to Marketplace
      </Link>

      <div className="bg-white border rounded-lg shadow-sm p-8 flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <span className="text-sm font-bold text-blue-600 uppercase tracking-wide">
            {product.vendor.storeName}
          </span>
          <h1 className="text-3xl font-bold text-black mt-2 mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description || "No description provided."}</p>
          
          <div className="border-t pt-4">
            <p className="text-gray-500 mb-1">Available Stock</p>
            <p className="font-bold text-black">{product.stock} units</p>
          </div>
        </div>

        <div className="w-full md:w-80 bg-gray-50 p-6 rounded-lg border">
          <p className="text-4xl font-bold text-black mb-6">
            ${(product.price / 100).toFixed(2)}
          </p>
          
          <BuyButton productId={product.id} />
          
          <p className="text-xs text-gray-500 text-center mt-4">
            Secure checkout powered by Next.js
          </p>
        </div>
      </div>
    </div>
  );
}