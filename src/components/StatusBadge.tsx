const statusConfig: Record<string, { label: string; className: string }> = {
  APPLIED: {
    label: "Applied",
    className: "bg-blue-100 text-blue-800",
  },
  PHONE_SCREEN: {
    label: "Phone Screen",
    className: "bg-yellow-100 text-yellow-800",
  },
  INTERVIEW: {
    label: "Interview",
    className: "bg-purple-100 text-purple-800",
  },
  OFFER: {
    label: "Offer",
    className: "bg-green-100 text-green-800",
  },
  REJECTED: {
    label: "Rejected",
    className: "bg-red-100 text-red-800",
  },
};

export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] ?? {
    label: status,
    className: "bg-gray-100 text-gray-800",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}

export const ALL_STATUSES = Object.keys(statusConfig) as Array<
  keyof typeof statusConfig
>;

export { statusConfig };
