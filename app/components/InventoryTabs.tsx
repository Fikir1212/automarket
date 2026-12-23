"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function InventoryTabs() {
  const searchParams = useSearchParams();
  const current = searchParams.get("filter") || "all";

  const tabs = [
    { key: "all", label: "ሁሉም" },
    { key: "available", label: "ያሉ" },
    { key: "sold", label: "የተሸጡ" },
  ];

  return (
    <div className="flex gap-2 mb-4">
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          href={`/dashboard?filter=${tab.key}`}
          className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
            current === tab.key
              ? "bg-[#C6F432] text-black"
              : "bg-white/10 text-white/70 hover:bg-white/20"
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}