"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditStoreForm({ dealer }: { dealer: any }) {
  const [storeName, setStoreName] = useState(dealer.storeName);
  const [phone, setPhone] = useState(dealer.phone || "");
  const [location, setLocation] = useState(dealer.location || "");
  const [description, setDescription] = useState(dealer.description || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/dealer", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ storeName, phone, location, description }),
    });

    if (res.ok) {
      router.push("/dashboard");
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
        placeholder="አድራሻ"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        required
        className="border border-white/20 bg-black/40 p-2 rounded text-white"
      />
      <textarea
        placeholder="መግለጫ"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border border-white/20 bg-black/40 p-2 rounded text-white"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-[#C6F432] text-black font-bold p-2 rounded hover:bg-[#d4ff4d]"
      >
        {loading ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}