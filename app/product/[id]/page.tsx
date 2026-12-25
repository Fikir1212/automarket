import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { timeAgo } from "@/lib/timeAgo";

export default async function CarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;

  const car = await prisma.car.findUnique({
    where: { id: resolvedParams.id },
    include: { dealer: true },
  });

  if (!car) notFound();

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto min-h-screen">
      <Link href="/" className="text-[#C6F432] hover:underline mb-6 inline-block font-medium">
        &larr; ወደ ገበያው ተመለስ
      </Link>

      <div className="bg-[#111214] border border-white/10 rounded-2xl shadow-sm p-4 sm:p-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          {car.images && car.images.length > 0 && (
            <div className="mb-6">
              <img
                src={car.images[0]}
                alt={car.name}
                className="w-full h-64 sm:h-96 object-cover rounded-xl border border-white/10 mb-4"
              />
              {car.images.length > 1 && (
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {car.images.slice(1).map((img: string, index: number) => (
                    <img
                      key={index}
                      src={img}
                      alt={`${car.name} ${index + 2}`}
                      className="w-full h-32 sm:h-40 object-cover rounded-lg border border-white/10"
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {car.status === "SOLD" && (
            <div className="inline-block bg-red-600 text-white text-xs font-extrabold px-3 py-1.5 rounded-lg mb-3">
              ተሽጧል · SOLD
            </div>
          )}

          <Link
            href={`/dealer/${car.dealerId}`}
            className="text-sm font-bold text-[#C6F432] uppercase tracking-wide hover:underline"
          >
            {car.dealer.storeName}
          </Link>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 mb-2">
            {car.name}
          </h1>

          <p className="text-white/40 text-xs sm:text-sm mb-4">
            {timeAgo(car.createdAt)}
          </p>

          <p className="text-white/60 mb-6">{car.description || "መግለጫ አልተሰጠም።"}</p>

          <div className="border-t border-white/10 pt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-white/40 text-xs mb-1">ብራንድ</p>
              <p className="font-bold text-white">{car.brand}</p>
            </div>
            <div>
              <p className="text-white/40 text-xs mb-1">ሞዴል</p>
              <p className="font-bold text-white">{car.model}</p>
            </div>
            <div>
              <p className="text-white/40 text-xs mb-1">ዓመት</p>
              <p className="font-bold text-white">{car.year}</p>
            </div>
            <div>
              <p className="text-white/40 text-xs mb-1">ኪሎሜትር</p>
              <p className="font-bold text-white">{car.mileage.toLocaleString()} ኪሜ</p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-80 bg-black/40 p-6 rounded-xl border border-white/10 h-fit">
          <p className="text-3xl sm:text-4xl font-extrabold text-[#C6F432] mb-6">
            {formatPrice(car.price)}
          </p>

          <div className="bg-[#17181A] p-4 rounded-lg border border-white/10 mb-4">
            <p className="text-xs font-bold text-white/40 uppercase tracking-wider mb-2">
              ነጋዴውን ያግኙ
            </p>

            <Link
              href={`/dealer/${car.dealerId}`}
              className="font-bold text-white text-lg hover:text-[#C6F432] transition"
            >
              {car.dealer.storeName}
            </Link>

            {car.dealer.location && (
              <p className="text-white/50 text-sm mt-1">📍 {car.dealer.location}</p>
            )}

            {car.dealer.phone && (
              <a
                href={`tel:${car.dealer.phone}`}
                className="block mt-2 text-[#C6F432] font-semibold hover:underline"
              >
                📞 {car.dealer.phone}
              </a>
            )}
          </div>

          <p className="text-xs text-white/40 text-center mt-4">
            ለሙከራ መንዳት ወይም ድርድር ነጋዴውን ያግኙ።
          </p>
        </div>
      </div>
    </div>
  );
}