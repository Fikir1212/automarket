import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { timeAgo } from "@/lib/timeAgo";

export default async function HomePage() {
  const cars = await prisma.car.findMany({
    include: { dealer: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* HERO */}
      <div className="bg-[#0B0B0C] rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-white border border-white/10 relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-[#C6F432] font-semibold tracking-wider text-xs sm:text-sm uppercase mb-2 block">
            ወደ ገበያው እንኳን በደህና መጡ
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4">
            ፍጹም መኪናዎን <span className="text-[#C6F432]">ያግኙ</span>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-white/60 max-w-xl mb-5 sm:mb-8">
            በአንድ ቦታ ከታመኑ ነጋዴዎች ጥራት ያላቸውን መኪኖች ይመልከቱ።
          </p>
          <Link
            href="#listings"
            className="inline-block bg-[#C6F432] hover:bg-[#d4ff4d] text-black font-bold py-2 sm:py-3 px-4 sm:px-8 rounded-xl transition-all text-sm sm:text-base"
          >
            መኪኖችን ይመልከቱ
          </Link>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#C6F432] opacity-20 blur-3xl"></div>
      </div>

      {/* LISTINGS */}
      <div id="listings" className="bg-[#111214] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-white/10">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">ያሉ መኪኖች</h2>

        {cars.length === 0 ? (
          <div className="text-center py-10 sm:py-12 bg-black/30 rounded-xl border border-dashed border-white/20">
            <p className="text-white/50 text-sm sm:text-lg">እስካሁን የተጨመሩ መኪኖች የሉም</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
            {cars.map((car: any) => (
              <div
                key={car.id}
                className="group rounded-2xl border border-white/10 overflow-hidden hover:border-[#C6F432]/50 transition-all duration-300 flex flex-col bg-[#17181A]"
              >
                <Link href={`/product/${car.id}`} className="relative block">
                  {car.images?.[0] && (
                    <img
                      src={car.images[0]}
                      alt={car.name}
                      className={`w-full h-32 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300 ${
                        car.status === "SOLD" ? "opacity-60" : ""
                      }`}
                    />
                  )}
                  {car.status === "SOLD" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="bg-red-600 text-white font-extrabold text-xs sm:text-lg px-3 sm:px-5 py-1.5 sm:py-2 rounded-lg rotate-[-12deg] shadow-lg tracking-wider">
                        ተሽጧል · SOLD
                      </span>
                    </div>
                  )}
                </Link>

                <div className="p-3 sm:p-6 flex-grow">
                  <Link
                    href={`/dealer/${car.dealerId}`}
                    className="inline-block text-[9px] sm:text-xs font-bold text-black bg-[#C6F432] px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full uppercase tracking-wider hover:bg-[#d4ff4d]"
                  >
                    {car.dealer.storeName}
                  </Link>
                  <Link href={`/product/${car.id}`}>
                    <h3 className="text-sm sm:text-lg font-bold text-white mt-1.5 sm:mt-2 mb-0.5 sm:mb-1 group-hover:text-[#C6F432] transition-colors leading-snug">
                      {car.name}
                    </h3>
                    <p className="text-white/50 text-[10px] sm:text-sm">
                      {car.year} · {car.mileage} ኪሜ
                    </p>
                    <p className="text-white/40 text-[9px] sm:text-xs mt-1">
                      {timeAgo(car.createdAt)}
                    </p>
                  </Link>
                </div>

                <div className="px-3 sm:px-6 py-2.5 sm:py-4 bg-black/40 border-t border-white/10 flex justify-between items-center">
                  <div>
                    <p className="text-[9px] sm:text-xs text-white/40 uppercase font-bold">ዋጋ</p>
                    <p className="text-xs sm:text-xl font-bold text-[#C6F432]">
                      {formatPrice(car.price)}
                    </p>
                  </div>
                  <Link
                    href={`/product/${car.id}`}
                    className="bg-white text-black px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-[10px] sm:text-sm font-medium hover:bg-[#C6F432] transition-colors"
                  >
                    ይመልከቱ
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