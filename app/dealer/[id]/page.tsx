import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { getCurrentUser } from "@/lib/auth";
import ReviewForm from "@/app/components/ReviewForm";

export default async function DealerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();

  const dealer = await prisma.dealer.findUnique({
    where: { id },
    include: {
      cars: { orderBy: { createdAt: "desc" } },
      reviews: {
        include: { user: { select: { email: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!dealer || dealer.status !== "APPROVED") notFound();

  const avgRating =
    dealer.reviews.length > 0
      ? (
          dealer.reviews.reduce((sum, r) => sum + r.rating, 0) /
          dealer.reviews.length
        ).toFixed(1)
      : "0.0";

  const alreadyReviewed = user
    ? dealer.reviews.some((r) => r.userId === user.id)
    : false;

  return (
    <div className="space-y-6">
      {/* DEALER HEADER */}
      <div className="bg-[#0B0B0C] rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-white border border-white/10">
        <span className="text-[#C6F432] text-xs font-bold uppercase tracking-wider">ነጋዴ</span>
        <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">{dealer.storeName}</h1>

        <div className="flex items-center gap-2 mt-2">
          <div className="flex text-[#C6F432] text-lg">
            {[1, 2, 3, 4, 5].map((s) => (
              <span key={s} className={s <= Math.round(Number(avgRating)) ? "" : "text-white/20"}>
                ★
              </span>
            ))}
          </div>
          <span className="text-white/60 text-sm">
            {avgRating} ({dealer.reviews.length} reviews)
          </span>
        </div>

        {dealer.description && (
          <p className="text-white/60 mt-3 max-w-xl">{dealer.description}</p>
        )}

        <div className="flex flex-wrap gap-4 mt-4 text-sm text-white/70">
          {dealer.location && <span>📍 {dealer.location}</span>}
          {dealer.phone && (
            <a href={`tel:${dealer.phone}`} className="text-[#C6F432] hover:underline">
              📞 {dealer.phone}
            </a>
          )}
        </div>
      </div>

      {/* DEALER CARS */}
      <div className="bg-[#111214] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-white/10">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
          የነጋዴው መኪኖች ({dealer.cars.length})
        </h2>

        {dealer.cars.length === 0 ? (
          <p className="text-white/50">ይህ ነጋዴ እስካሁን መኪና አልመዘገበም።</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
            {dealer.cars.map((car: any) => (
              <Link
                key={car.id}
                href={`/product/${car.id}`}
                className="group rounded-2xl border border-white/10 overflow-hidden hover:border-[#C6F432]/50 transition-all bg-[#17181A]"
              >
                <div className="relative">
                  {car.images?.[0] && (
                    <img
                      src={car.images[0]}
                      alt={car.name}
                      className={`w-full h-32 sm:h-44 object-cover ${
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
                </div>
                <div className="p-3 sm:p-5">
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#C6F432] transition">
                    {car.name}
                  </h3>
                  <p className="text-white/50 text-[10px] sm:text-xs mt-1">
                    {car.year} · {car.mileage} ኪሜ
                  </p>
                  <p className="text-[#C6F432] font-bold text-sm sm:text-lg mt-2">
                    {formatPrice(car.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* REVIEWS */}
      <div className="bg-[#111214] rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-white/10">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
          ግምገማዎች ({dealer.reviews.length})
        </h2>

        {dealer.reviews.length === 0 ? (
          <p className="text-white/50">እስካሁን ግምገማ የለም።</p>
        ) : (
          <div className="space-y-4">
            {dealer.reviews.map((review: any) => (
              <div key={review.id} className="bg-[#17181A] p-4 rounded-xl border border-white/10">
                <div className="flex justify-between items-start">
                  <p className="text-white/70 text-sm">{review.user.email.split("@")[0]}</p>
                  <div className="text-[#C6F432] text-sm">
                    {"★".repeat(review.rating)}
                    <span className="text-white/20">{"★".repeat(5 - review.rating)}</span>
                  </div>
                </div>
                {review.comment && (
                  <p className="text-white/80 mt-2 text-sm">{review.comment}</p>
                )}
                <p className="text-white/30 text-xs mt-2">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* REVIEW FORM */}
        {user && !alreadyReviewed && (
          <div className="mt-6">
            <ReviewForm dealerId={dealer.id} />
          </div>
        )}
        {user && alreadyReviewed && (
          <p className="text-white/40 text-sm mt-4">አስቀድመው ግምገማ ሰጥተዋል።</p>
        )}
        {!user && (
          <p className="text-white/50 text-sm mt-4">
            ግምገማ ለመስጠት <Link href="/login" className="text-[#C6F432] hover:underline">ይግቡ</Link>።
          </p>
        )}
      </div>
    </div>
  );
}