import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    include: { vendor: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-900">Welcome to the Marketplace</h1>
      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white border rounded shadow-sm hover:shadow-md transition">
              <div className="p-6">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                  {product.vendor.storeName}
                </span>
                <h2 className="text-xl font-bold text-black mt-2 mb-2">{product.name}</h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description || "No description provided."}
                </p>
                
                <div className="flex justify-between items-center mt-4 border-t pt-4">
                  <span className="text-2xl font-bold text-black">
                    ${(product.price / 100).toFixed(2)}
                  </span>
                  <Link 
                    href={`/product/${product.id}`} 
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}