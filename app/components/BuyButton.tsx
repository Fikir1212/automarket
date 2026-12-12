"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BuyButton({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleBuy = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");

      router.push("/");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {error && <p className="text-red-500 text-sm mb-2 text-center">{error}</p>}
      <button 
        onClick={handleBuy}
        disabled={loading}
        className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded hover:bg-green-700 transition disabled:bg-gray-400"
      >
        {loading ? "Processing..." : "Buy Now"}
      </button>
    </div>
  );
}