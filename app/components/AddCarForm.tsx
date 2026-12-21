"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddCarForm() {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [mileage, setMileage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []).slice(0, 3);
    console.log("Selected files:", selectedFiles.length, selectedFiles.map(f => f.name));
    setFiles(selectedFiles);
    setPreviews(selectedFiles.map((file) => URL.createObjectURL(file)));
  };

  const uploadImages = async () => {
    if (files.length === 0) return [];
    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));
    
    console.log("Uploading files count:", files.length);
    
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    
    console.log("Upload response:", data);
    
    if (!res.ok) throw new Error(data.error || "Image upload failed");
    return data.urls as string[];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const uploadedUrls = await uploadImages();
      console.log("Uploaded URLs:", uploadedUrls);

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, brand, model, year, mileage, price, description,
          images: uploadedUrls,
        }),
      });

      const data = await res.json();
      console.log("Product save response:", data);
      
      if (!res.ok) throw new Error(data.error || "Failed to add car");

      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <input type="text" placeholder="Car Name" value={name} onChange={(e) => setName(e.target.value)} required className="border p-2 rounded text-black" />
      <div className="flex gap-4">
        <input type="text" placeholder="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} required className="border p-2 rounded text-black w-1/2" />
        <input type="text" placeholder="Model" value={model} onChange={(e) => setModel(e.target.value)} required className="border p-2 rounded text-black w-1/2" />
      </div>
      <div className="flex gap-4">
        <input type="number" placeholder="Year" value={year} onChange={(e) => setYear(e.target.value)} required className="border p-2 rounded text-black w-1/2" />
        <input type="number" placeholder="Mileage (km)" value={mileage} onChange={(e) => setMileage(e.target.value)} required className="border p-2 rounded text-black w-1/2" />
      </div>
      <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required step="0.01" className="border p-2 rounded text-black" />
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2 rounded text-black" />

      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-neutral-300 rounded-lg cursor-pointer bg-zinc-50 hover:bg-zinc-100 transition">
        <span className="text-neutral-500 text-sm">አንዴ ሶስት ምስሎችን ይጫኑ (click three image at once)</span>
        <span className="text-amber-600 font-semibold mt-1">Browse Files</span>
        <input type="file" accept="image/*" multiple onChange={handleFileChange} className="hidden" />
      </label>

      {previews.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {previews.map((src, index) => (
            <img key={index} src={src} alt={`Preview ${index + 1}`} className="h-24 w-full object-cover rounded-lg border" />
          ))}
        </div>
      )}

      <button type="submit" disabled={loading} className="bg-amber-500 text-neutral-950 font-bold p-2 rounded hover:bg-amber-400">
        {loading ? "Uploading & Saving..." : "Save Car"}
      </button>
    </form>
  );
}