import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import BecomeDealerForm from "../components/BecomeDealerForm";
import { formatPrice } from "@/lib/format";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const dealer = await prisma.dealer.findUnique({
    where: { userId: user.id },
    include: { cars: true },
  });

  if (!dealer) {
    return (
      <div className="max-w-md mx-auto mt-12 sm:mt-20">
        <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-xl border border-neutral-200">
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-2">ነጋዴ ይሁኑ</h2>
          <p className="text-sm sm:text-base text-neutral-500 mb-4 sm:mb-6">መኪና መሸጥ ለመጀመር የንግድ ስምዎን ይፍጠሩ።</p>
          <BecomeDealerForm />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* HERO */}
      <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-amber-400 font-semibold tracking-wider text-xs sm:text-sm uppercase mb-2 block">
            የነጋዴ ዳሽቦርድ
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4">
            እንኳን በደህና ተመለሱ፣ {dealer.storeName}
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-neutral-300 max-w-xl mb-5 sm:mb-8">
            የመኪና ዝርዝሮችዎን ያስተዳድሩ 
          </p>
          <Link
            href="/dashboard/products"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold py-2 sm:py-3 px-4 sm:px-8 rounded-xl transition-all shadow-lg text-sm sm:text-base"
          >
            + አዲስ መኪና ጨምር
          </Link>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-amber-500 opacity-20 blur-3xl"></div>
      </div>

      {/* YOUR CARS */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-neutral-200 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-4 sm:mb-6">የእርስዎ መኪኖች</h2>
        {dealer.cars.length === 0 ? (
          <div className="text-center py-10 sm:py-12 bg-zinc-50 rounded-xl border border-dashed border-neutral-300">
            <p className="text-neutral-500 text-sm sm:text-base">እስካሁን ምንም መኪና አልመዘገቡም።</p>
          </div>
        ) : (
          <>
            {/* MOBILE: Horizontal scroll */}
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x md:hidden">
              {dealer.cars.map((car: any) => (
                <div key={car.id} className="min-w-[260px] max-w-[260px] snap-start rounded-2xl border border-neutral-200 overflow-hidden bg-white shrink-0">
                  {car.images?.[0] && (
                    <img src={car.images[0]} alt={car.name} className="w-full h-36 object-cover" />
                  )}
                  <div className="p-4">
                    <h4 className="text-base font-bold text-neutral-900 mb-1">{car.name}</h4>
                    <p className="text-neutral-500 text-xs mb-3">{car.year} · {car.mileage} ኪሜ</p>
                    <div className="flex justify-between items-end mt-3 pt-3 border-t border-neutral-100">
                      <div>
                        <p className="text-[10px] text-neutral-400 uppercase font-bold">ዋጋ</p>
                        <p className="text-base font-bold text-neutral-900">{formatPrice(car.price)}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${car.status === "AVAILABLE" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-700"}`}>
                        {car.status === "AVAILABLE" ? "ይገኛል" : "ተሽጧል"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* DESKTOP: Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dealer.cars.map((car: any) => (
                <div key={car.id} className="rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all bg-white">
                  {car.images?.[0] && (
                    <img src={car.images[0]} alt={car.name} className="w-full h-40 object-cover" />
                  )}
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-neutral-900 mb-1">{car.name}</h4>
                    <p className="text-neutral-500 text-sm mb-4">{car.year} · {car.mileage} ኪሜ</p>
                    <div className="flex justify-between items-end mt-4 pt-4 border-t border-neutral-100">
                      <div>
                        <p className="text-xs text-neutral-400 uppercase font-bold">ዋጋ</p>
                        <p className="text-xl font-bold text-neutral-900">{formatPrice(car.price)}</p>
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${car.status === "AVAILABLE" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-700"}`}>
                        {car.status === "AVAILABLE" ? "ይገኛል" : "ተሽጧል"}
                      </span>
                    </div>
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