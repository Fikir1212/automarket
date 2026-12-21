import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function HomePage() {
  const cars = await prisma.car.findMany({
    include: { dealer: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-amber-400 font-semibold tracking-wider text-sm uppercase mb-2 block">
            Welcome to the Marketplace
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Find Your Perfect Car
          </h1>
          <p className="text-neutral-300 max-w-xl mb-8 text-lg">
            Browse quality cars from trusted dealers all in one place.
            Secure checkout, verified listings.
          </p>
          <Link
            href="#listings"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold py-3 px-8 rounded-xl transition-all shadow-lg"
          >
            Browse Cars
          </Link>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-amber-500 opacity-20 blur-3xl"></div>
      </div>

      <div id="listings" className="bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm">
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Available Cars</h2>
        
        {cars.length === 0 ? (
          <div className="text-center py-12 bg-zinc-50 rounded-xl border border-dashed border-neutral-300">
            <p className="text-neutral-500 text-lg">No cars available yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => (
              <div key={car.id} className="group rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col">
                {car.images?.[0] && (
                  <img
                    src={car.images[0]}
                    alt={car.name}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6 flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full uppercase tracking-wider">
                      {car.dealer.storeName}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-1 group-hover:text-amber-600 transition-colors">
                    {car.name}
                  </h3>
                  <p className="text-neutral-500 text-sm">
                    {car.year} · {car.mileage} km
                  </p>
                </div>
                <div className="px-6 py-4 bg-zinc-50 border-t border-neutral-100 flex justify-between items-center">
                  <div>
                    <p className="text-xs text-neutral-400 uppercase font-bold">Price</p>
                    <p className="text-xl font-bold text-neutral-900">
                      ${(car.price / 100).toFixed(2)}
                    </p>
                  </div>
                  <Link
                    href={`/product/${car.id}`}
                    className="bg-neutral-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-500 hover:text-neutral-950 transition-colors"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}