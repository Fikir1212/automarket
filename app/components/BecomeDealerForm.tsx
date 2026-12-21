"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BecomeDealerForm() {
  const [storeName, setStoreName] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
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
      body: JSON.stringify({ storeName, description, phone }),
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
        placeholder="Dealership Name"
        value={storeName}
        onChange={(e) => setStoreName(e.target.value)}
        required
        className="border p-2 rounded text-black"
      />
      <input
        type="text"
        placeholder="Phone Number (e.g., +251 911 123 456)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
        className="border p-2 rounded text-black"
      />
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 rounded text-black"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-amber-500 text-neutral-950 font-bold p-2 rounded hover:bg-amber-400"
      >
        {loading ? "Creating..." : "Create Dealership"}
      </button>
    </form>
  );
}