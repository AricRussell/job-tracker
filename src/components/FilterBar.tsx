"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { ALL_STATUSES, statusConfig } from "@/components/StatusBadge";

export function FilterBar({ activeStatus }: { activeStatus: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setFilter(status: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (status === "ALL") {
      params.delete("status");
    } else {
      params.set("status", status);
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  const filters = [{ key: "ALL", label: "All" }, ...ALL_STATUSES.map((s) => ({ key: s, label: statusConfig[s].label }))];

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
            activeStatus === key
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
