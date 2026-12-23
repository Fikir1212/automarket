"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ApproveDealerButtons({
  dealerId,
  status,
}: {
  dealerId: string;
  status: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const updateStatus = async (newStatus: string) => {
    setLoading(true);
    await fetch(`/api/admin/dealers/${dealerId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    router.refresh();
    setLoading(false);
  };

  if (status === "APPROVED") {
    return (
      <button
        disabled={loading}
        onClick={() => updateStatus("PENDING")}
        className="text-xs bg-white/10 text-white px-3 py-1.5 rounded hover:bg-white/20"
      >
        Revoke
      </button>
    );
  }

  return (
    <div className="flex gap-2">
      <button
        disabled={loading}
        onClick={() => updateStatus("APPROVED")}
        className="text-xs bg-[#C6F432] text-black font-bold px-3 py-1.5 rounded hover:bg-[#d4ff4d]"
      >
        Approve
      </button>
      <button
        disabled={loading}
        onClick={() => updateStatus("REJECTED")}
        className="text-xs bg-red-500/20 text-red-400 px-3 py-1.5 rounded hover:bg-red-500/30"
      >
        Reject
      </button>
    </div>
  );
}