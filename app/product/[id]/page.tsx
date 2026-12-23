import { timeAgo } from "@/lib/timeAgo";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

export default async function CarPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;

  const car = await prisma.car.findUnique({
    where: { id: resolvedParams.id },
    include: { dealer: true },
  });

  if (!car) notFound();

  return (
    <div className="p-8 max-w-6xl mx-auto bg-zinc-100 min-h-screen">
      <Link href="/" className="text-amber-600 hover:underline mb-6 inline-block font-medium">
        &larr; ወደ ገበያው ተመለስ
      </Link>

      <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm p-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          {car.images && car.images.length > 0 && (
            <div className="mb-6">
              <img src={car.images[0]} alt={car.name} className="w-full h-96 object-cover rounded-xl border border-neutral-200 mb-4" />
              {car.images.length > 1 && (
                <div className="grid grid-cols-2 gap-4">
                  {car.images.slice(1).map((img: string, index: number) => (
                    <img key={index} src={img} alt={`${car.name} ${index + 2}`} className="w-full h-40 object-cover rounded-lg border border-neutral-200" />
                  ))}
                </div>
              )}
            </div>
          )}

          <span className="text-sm font-bold text-amber-600 uppercase tracking-wide">
            {car.dealer.storeName}
          </span>
          <h1 className="text-3xl font-extrabold text-neutral-900 mt-2 mb-4">{car.name}</h1>
          <p className="text-neutral-500 text-sm mb-4">
              {timeAgo(car.createdAt)}
              </p>
          <p className="text-neutral-600 mb-6">{car.description || "መግለጫ አልተሰጠም።"}</p>

          <div className="border-t border-neutral-200 pt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-neutral-500 text-sm mb-1">ብራንድ</p>
              <p className="font-bold text-neutral-900">{car.brand}</p>
            </div>
            <div>
              <p className="text-neutral-500 text-sm mb-1">ሞዴል</p>
              <p className="font-bold text-neutral-900">{car.model}</p>
            </div>
            <div>
              <p className="text-neutral-500 text-sm mb-1">ዓመት</p>
              <p className="font-bold text-neutral-900">{car.year}</p>
            </div>
            <div>
              <p className="text-neutral-500 text-sm mb-1">ኪሎሜትር</p>
              <p className="font-bold text-neutral-900">{car.mileage} ኪሜ</p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-80 bg-zinc-50 p-6 rounded-xl border border-neutral-200 h-fit">
          <p className="text-4xl font-extrabold text-neutral-900 mb-6">{formatPrice(car.price)}</p>

          <div className="bg-white p-4 rounded-lg border border-neutral-200 mb-4">
            <p className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">ነጋዴውን ያግኙ</p>
            <p className="font-bold text-neutral-900 text-lg">{car.dealer.storeName}</p>
            {car.dealer.phone && (
              <a href={`tel:${car.dealer.phone}`} className="block mt-2 text-amber-600 font-semibold hover:underline">
                📞 {car.dealer.phone}
              </a>
            )}
          </div>

          <p className="text-xs text-neutral-500 text-center mt-4">
            ለሙከራ መንዳት ወይም ድርድር ነጋዴውን ያግኙ።
          </p>
        </div>
      </div>
    </div>
  );
}