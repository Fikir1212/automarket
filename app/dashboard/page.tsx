import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import BecomeDealerForm from "../components/BecomeDealerForm";
import { formatPrice } from "@/lib/format";
import CarActions from "../components/CarActions";
import InventoryTabs from "../components/InventoryTabs";
import { timeAgo } from "@/lib/timeAgo";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { filter = "all" } = await searchParams;

  const dealer = await prisma.dealer.findUnique({
    where: { userId: user.id },
    include: { cars: true },
  });

  if (!dealer) {
    return (
      <div className="max-w-md mx-auto mt-12 sm:mt-20">
        <div className="bg-[#111214] p-5 sm:p-8 rounded-2xl border border-white/10">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">ነጋዴ ይሁኑ</h2>
          <p className="text-sm sm:text-base text-white/50 mb-4 sm:mb-6">
            መኪና መሸጥ ለመጀመር የንግድ ስምዎን ይፍጠሩ።
          </p>
          <BecomeDealerForm />
        </div>
      </div>
    );
  }

  if (dealer.status === "PENDING") {
    return (
      <div className="max-w-md mx-auto mt-12 sm:mt-20">
        <div className="bg-[#111214] p-8 rounded-2xl border border-yellow-500/30 text-center">
          <div className="text-4xl mb-4">⏳</div>
          <h2 className="text-xl font-bold text-white mb-2">ማመልከቻዎ በመጠባበቅ ላይ</h2>
          <p className="text-white/60">
            የንግድ ስምዎ ማረጋገጫ እስኪጠናቀቅ ድረስ እባክዎ ይጠብቁ።
          </p>
        </div>
      </div>
    );
  }

  if (dealer.status === "REJECTED") {
    return (
      <div className="max-w-md mx-auto mt-12 sm:mt-20">
        <div className="bg-[#111214] p-8 rounded-2xl border border-red-500/30 text-center">
          <div className="text-4xl mb-4">❌</div>
          <h2 className="text-xl font-bold text-white mb-2">ማመልከቻዎ ተቀባይነት አላገኘም</h2>
        </div>
      </div>
    );
  }

  const totalCars = dealer.cars.length;
  const availableCars = dealer.cars.filter((c) => c.status === "AVAILABLE").length;
  const soldCars = dealer.cars.filter((c) => c.status === "SOLD").length;
  const totalValue = dealer.cars
    .filter((c) => c.status === "AVAILABLE")
    .reduce((sum, c) => sum + c.price, 0);

  const filteredCars =
    filter === "available"
      ? dealer.cars.filter((c) => c.status === "AVAILABLE")
      : filter === "sold"
      ? dealer.cars.filter((c) => c.status === "SOLD")
      : dealer.cars;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* HERO */}
      <div className="bg-[#0B0B0C] rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-white border border-white/10 relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-[#C6F432] font-semibold tracking-wider text-xs sm:text-sm uppercase mb-2 block">
            የነጋዴ ዳሽቦርድ
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4">
            እንኳን በደህና ተመለሱ፣ <span className="text-[#C6F432]">{dealer.storeName}</span>
          </h1>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/dashboard/products"
              className="inline-block bg-[#C6F432] hover:bg-[#d4ff4d] text-black font-bold py-2 sm:py-3 px-4 sm:px-8 rounded-xl transition-all text-sm sm:text-base"
            >
              + አዲስ መኪና ጨምር
            </Link>

            <Link
              href="/dashboard/settings"
              className="inline-block bg-white/10 hover:bg-white/20 text-white font-bold py-2 sm:py-3 px-4 sm:px-6 rounded-xl transition-all text-sm sm:text-base"
            >
            Edit Store 
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#C6F432] opacity-20 blur-3xl"></div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#111214] border border-white/10 rounded-xl p-4">
          <p className="text-xs text-white/40 uppercase font-bold">ጠቅላላ መኪኖች</p>
          <p className="text-2xl font-bold text-white">{totalCars}</p>
        </div>
        <div className="bg-[#111214] border border-white/10 rounded-xl p-4">
          <p className="text-xs text-white/40 uppercase font-bold">ያሉ (Unsold)</p>
          <p className="text-2xl font-bold text-[#C6F432]">{availableCars}</p>
        </div>
        <div className="bg-[#111214] border border-white/10 rounded-xl p-4">
          <p className="text-xs text-white/40 uppercase font-bold">የተሸጡ</p>
          <p className="text-2xl font-bold text-red-400">{soldCars}</p>
        </div>
        <div className="bg-[#111214] border border-white/10 rounded-xl p-4">
          <p className="text-xs text-white/40 uppercase font-bold">ጠቅላላ ዋጋ</p>
          <p className="text-lg sm:text-2xl font-bold text-[#C6F432]">
            {formatPrice(totalValue)}
          </p>
        </div>
      </div>

      {/* YOUR CARS */}
      <div className="bg-[#111214] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">የእርስዎ መኪኖች</h2>
          <InventoryTabs />
        </div>

        {filteredCars.length === 0 ? (
          <div className="text-center py-10 sm:py-12 bg-black/30 rounded-xl border border-dashed border-white/20">
            <p className="text-white/50 text-sm sm:text-base">
              {filter === "sold"
                ? "የተሸጡ መኪኖች የሉም"
                : filter === "available"
                ? "ያሉ መኪኖች የሉም"
                : "እስካሁን ምንም መኪና አልመዘገቡም።"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {filteredCars.map((car: any) => (
              <div
                key={car.id}
                className="rounded-2xl border border-white/10 overflow-hidden bg-[#17181A]"
              >
                <Link href={`/product/${car.id}`} className="block relative">
                  {car.images?.[0] && (
                    <img
                      src={car.images[0]}
                      alt={car.name}
                      className={`w-full h-36 sm:h-40 object-cover ${
                        car.status === "SOLD" ? "opacity-60" : ""
                      }`}
                    />
                  )}
                  {car.status === "SOLD" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="bg-red-600 text-white font-extrabold text-xs px-3 py-1 rounded-lg rotate-[-12deg]">
                        ተሽጧል
                      </span>
                    </div>
                  )}
                </Link>

                <div className="p-4 sm:p-6">
                  <h4 className="text-base sm:text-lg font-bold text-white mb-1">{car.name}</h4>
                  <p className="text-white/50 text-xs sm:text-sm mb-1">
                    {car.year} · {car.mileage} ኪሜ
                  </p>
                  <p className="text-white/40 text-[10px] sm:text-xs mb-3">
                    {timeAgo(car.createdAt)}
                  </p>

                  <div className="flex justify-between items-end pt-3 border-t border-white/10">
                    <div>
                      <p className="text-[10px] text-white/40 uppercase font-bold">ዋጋ</p>
                      <p className="text-base sm:text-xl font-bold text-[#C6F432]">
                        {formatPrice(car.price)}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs font-bold px-2 py-1 rounded-full ${
                        car.status === "AVAILABLE"
                          ? "bg-[#C6F432] text-black"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {car.status === "AVAILABLE" ? "ይገኛል" : "ተሽጧል"}
                    </span>
                  </div>
                  <CarActions carId={car.id} status={car.status} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}