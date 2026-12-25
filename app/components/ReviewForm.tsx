"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReviewForm({ dealerId }: { dealerId: string }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dealerId, rating, comment }),
    });

    const data = await res.json();

    if (res.ok) {
      setComment("");
      setRating(5);
      router.refresh();
    } else {
      setError(data.error);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#17181A] p-4 sm:p-6 rounded-2xl border border-white/10">
      <h3 className="text-white font-bold mb-3">የእርስዎን ግምገማ ያክሉ</h3>

      {error && <p className="text-red-400 text-sm mb-2">{error}</p>}

      <div className="flex gap-1 mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className={`text-2xl ${star <= rating ? "text-[#C6F432]" : "text-white/20"}`}
          >
            ★
          </button>
        ))}
      </div>

      <textarea
        placeholder="አስተያየትዎን ይጻፉ (optional)"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full border border-white/20 bg-black/40 p-2 rounded text-white mb-3"
        rows={3}
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-[#C6F432] text-black font-bold px-4 py-2 rounded hover:bg-[#d4ff4d]"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}