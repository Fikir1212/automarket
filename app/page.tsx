import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

export default async function HomePage() {
  const cars = await prisma.car.findMany({
    include: { dealer: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* HERO */}
      <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-amber-400 font-semibold tracking-wider text-xs sm:text-sm uppercase mb-2 block">
            ወደ ገበያው እንኳን በደህና መጡ
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4">
            ፍጹም መኪናዎን ያግኙ
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-neutral-300 max-w-xl mb-5 sm:mb-8">
            በአንድ ቦታ ከታመኑ ነጋዴዎች ጥራት ያላቸውን መኪኖች ይመልከቱ
          </p>
          <Link
            href="#listings"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold py-2 sm:py-3 px-4 sm:px-8 rounded-xl transition-all shadow-lg text-sm sm:text-base"
          >
            መኪኖችን ይመልከቱ
          </Link>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-amber-500 opacity-20 blur-3xl"></div>
      </div>

      {/* LISTINGS */}
      <div id="listings" className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-neutral-200 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-4 sm:mb-6">ያሉ መኪኖች</h2>

        {cars.length === 0 ? (
          <div className="text-center py-10 sm:py-12 bg-zinc-50 rounded-xl border border-dashed border-neutral-300">
            <p className="text-neutral-500 text-sm sm:text-lg">እስካሁን የተጨመሩ መኪኖች የሉም</p>
          </div>
        ) : (
          <>
            {/* MOBILE: Horizontal scroll */}
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x md:hidden">
              {cars.map((car: any) => (
                <div key={car.id} className="min-w-[260px] max-w-[260px] snap-start rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col bg-white shrink-0">
                  {car.images?.[0] && (
                    <img src={car.images[0]} alt={car.name} className="w-full h-40 object-cover" />
                  )}
                  <div className="p-4 flex-grow">
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full uppercase tracking-wider">
                      {car.dealer.storeName}
                    </span>
                    <h3 className="text-base font-bold text-neutral-900 mt-2 mb-1">
                      {car.name}
                    </h3>
                    <p className="text-neutral-500 text-xs">
                      {car.year} · {car.mileage} ኪሜ
                    </p>
                  </div>
                  <div className="px-4 py-3 bg-zinc-50 border-t border-neutral-100 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] text-neutral-400 uppercase font-bold">ዋጋ</p>
                      <p className="text-base font-bold text-neutral-900">{formatPrice(car.price)}</p>
                    </div>
                    <Link href={`/product/${car.id}`} className="bg-neutral-900 text-white px-3 py-1.5 rounded-lg text-xs font-medium">
                      ይመልከቱ
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* DESKTOP: Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars.map((car: any) => (
                <div key={car.id} className="group rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col bg-white">
                  {car.images?.[0] && (
                    <img src={car.images[0]} alt={car.name} className="w-full h-48 object-cover" />
                  )}
                  <div className="p-6 flex-grow">
                    <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full uppercase tracking-wider">
                      {car.dealer.storeName}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-900 mt-2 mb-1 group-hover:text-amber-600 transition-colors">
                      {car.name}
                    </h3>
                    <p className="text-neutral-500 text-sm">
                      {car.year} · {car.mileage} ኪሜ
                    </p>
                  </div>
                  <div className="px-6 py-4 bg-zinc-50 border-t border-neutral-100 flex justify-between items-center">
                    <div>
                      <p className="text-xs text-neutral-400 uppercase font-bold">ዋጋ</p>
                      <p className="text-xl font-bold text-neutral-900">{formatPrice(car.price)}</p>
                    </div>
                    <Link href={`/product/${car.id}`} className="bg-neutral-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-500 hover:text-neutral-950 transition-colors">
                      ይመልከቱ
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}