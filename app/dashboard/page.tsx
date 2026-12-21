import { formatPrice } from "@/lib/format";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import BecomeDealerForm from "../components/BecomeDealerForm";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const dealer = await prisma.dealer.findUnique({
    where: { userId: user.id },
    include: { cars: true },
  });

  if (!dealer) {
    return (
      <div className="max-w-md mx-auto mt-20">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-neutral-200">
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Become a Dealer</h2>
          <p className="text-neutral-500 mb-6">Create a dealership to start selling cars.</p>
          <BecomeDealerForm />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="text-amber-400 font-semibold tracking-wider text-sm uppercase mb-2 block">
            Dealer Dashboard
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            እንኳን በደህና መጡ, {dealer.storeName}
          </h1>
          <p className="text-neutral-300 max-w-xl mb-8 text-lg">
            Manage your car listings and track your inventory.
          </p>
          <Link
            href="/dashboard/products"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold py-3 px-8 rounded-xl transition-all shadow-lg"
          >
           + አዲስ መኪና ጨምር
          </Link>
        </div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-amber-500 opacity-20 blur-3xl"></div>
      </div>

      <div className="bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm">
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">የእርስዎ መኪኖች</h2>
        {dealer.cars.length === 0 ? (
          <div className="text-center py-12 bg-zinc-50 rounded-xl border border-dashed border-neutral-300">
            <p className="text-neutral-500">You haven't listed any cars yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dealer.cars.map((car) => (
              <div key={car.id} className="rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg transition-all">
                {car.images?.[0] && (
                  <img
                    src={car.images[0]}
                    alt={car.name}
                    className="w-full h-40 object-cover"
                  />
                )}
                <div className="p-6">
                  <h4 className="text-lg font-bold text-neutral-900 mb-1">{car.name}</h4>
                  <p className="text-neutral-500 text-sm mb-4">{car.year} · {car.mileage} km</p>
                  <div className="flex justify-between items-end mt-4 pt-4 border-t border-neutral-100">
                    <div>
                      <p className="text-xs text-neutral-400 uppercase font-bold">Price</p>
                      <p className="text-xl font-bold text-neutral-900">{formatPrice(car.price)}</p>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${car.status === "AVAILABLE" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-700"}`}>
                      {car.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}