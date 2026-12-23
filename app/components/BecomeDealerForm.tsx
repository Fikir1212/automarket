"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BecomeDealerForm() {
  const [storeName, setStoreName] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/vendor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ storeName, description, phone, location }),
    });

    if (res.ok) {
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <input
        type="text"
        placeholder="የንግድ ስም"
        value={storeName}
        onChange={(e) => setStoreName(e.target.value)}
        required
        className="border border-white/20 bg-black/40 p-2 rounded text-white"
      />
      <input
        type="text"
        placeholder="ስልክ ቁጥር"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
        className="border border-white/20 bg-black/40 p-2 rounded text-white"
      />
      <input
        type="text"
        placeholder="አድራሻ (Location)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        required
        className="border border-white/20 bg-black/40 p-2 rounded text-white"
      />
      <textarea
        placeholder="መግለጫ (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border border-white/20 bg-black/40 p-2 rounded text-white"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-[#C6F432] text-black font-bold p-2 rounded hover:bg-[#d4ff4d]"
      >
        {loading ? "እየተልኩ..." : "ነጋዴ ለመሆን ያመልክቱ"}
      </button>
    </form>
  );
}