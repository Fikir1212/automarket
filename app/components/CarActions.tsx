"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function CarActions({ carId, status }: { carId: string; status: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const updateStatus = async (newStatus: string) => {
    setLoading(true);
    await fetch(`/api/cars/${carId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    router.refresh();
    setLoading(false);
  };

  const deleteCar = async () => {
    if (!confirm("Delete this car permanently?")) return;
    setLoading(true);
    await fetch(`/api/cars/${carId}`, { method: "DELETE" });
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="flex gap-2 mt-3 flex-wrap">
      <Link
        href={`/dashboard/cars/${carId}/edit`}
        className="text-[10px] sm:text-xs bg-white/10 text-white px-2 py-1 rounded hover:bg-white/20 transition"
      >
        Edit
      </Link>

      {status === "AVAILABLE" ? (
        <button
          disabled={loading}
          onClick={() => updateStatus("SOLD")}
          className="text-[10px] sm:text-xs bg-white/10 text-white px-2 py-1 rounded hover:bg-white/20 transition"
        >
          ተሽጧል ማድረግ
        </button>
      ) : (
        <button
          disabled={loading}
          onClick={() => updateStatus("AVAILABLE")}
          className="text-[10px] sm:text-xs bg-[#C6F432]/20 text-[#C6F432] px-2 py-1 rounded hover:bg-[#C6F432]/30 transition"
        >
          ይገኛል ማድረግ
        </button>
      )}

      <button
        disabled={loading}
        onClick={deleteCar}
        className="text-[10px] sm:text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded hover:bg-red-500/30 transition"
      >
        ሰርዝ
      </button>
    </div>
  );
}