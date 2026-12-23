"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditCarForm({ car }: { car: any }) {
  const [name, setName] = useState(car.name);
  const [brand, setBrand] = useState(car.brand);
  const [model, setModel] = useState(car.model);
  const [year, setYear] = useState(car.year);
  const [mileage, setMileage] = useState(car.mileage);
  const [price, setPrice] = useState(car.price / 100);
  const [description, setDescription] = useState(car.description || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch(`/api/cars/${car.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, brand, model, year, mileage, price, description }),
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
        placeholder="Car Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="border border-white/20 bg-black/40 p-2 rounded text-white"
      />
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          required
          className="border border-white/20 bg-black/40 p-2 rounded text-white w-1/2"
        />
        <input
          type="text"
          placeholder="Model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          required
          className="border border-white/20 bg-black/40 p-2 rounded text-white w-1/2"
        />
      </div>
      <div className="flex gap-4">
        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          required
          className="border border-white/20 bg-black/40 p-2 rounded text-white w-1/2"
        />
        <input
          type="number"
          placeholder="Mileage"
          value={mileage}
          onChange={(e) => setMileage(Number(e.target.value))}
          required
          className="border border-white/20 bg-black/40 p-2 rounded text-white w-1/2"
        />
      </div>
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
        required
        step="0.01"
        className="border border-white/20 bg-black/40 p-2 rounded text-white"
      />
      <textarea
        placeholder="Description"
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