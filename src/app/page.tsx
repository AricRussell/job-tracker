import Link from "next/link";
import { db } from "@/lib/db";
import { StatusBadge, statusConfig } from "@/components/StatusBadge";
import { FilterBar } from "@/components/FilterBar";
import { DeleteButton } from "@/components/DeleteButton";
import { Suspense } from "react";

type SearchParams = { status?: string; sort?: string };

async function getApplications(status?: string, sort?: string) {
  const orderBy =
    sort === "company"
      ? { company: "asc" as const }
      : sort === "role"
      ? { role: "asc" as const }
      : { appliedAt: "desc" as const };

  return db.jobApplication.findMany({
    where: status && status !== "ALL" ? { status } : undefined,
    orderBy,
  });
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`mt-1 text-3xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

async function Dashboard({ searchParams }: { searchParams: SearchParams }) {
  const { status, sort } = searchParams;
  const activeStatus = status ?? "ALL";

  const [applications, allApplications] = await Promise.all([
    getApplications(activeStatus === "ALL" ? undefined : activeStatus, sort),
    db.jobApplication.findMany({ select: { status: true } }),
  ]);

  const counts = allApplications.reduce<Record<string, number>>((acc, a) => {
    acc[a.status] = (acc[a.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <>
      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 mb-8">
        <StatCard label="Total" value={allApplications.length} color="text-gray-900" />
        <StatCard label="Applied" value={counts.APPLIED ?? 0} color="text-blue-600" />
        <StatCard label="Interviewing" value={(counts.PHONE_SCREEN ?? 0) + (counts.INTERVIEW ?? 0)} color="text-purple-600" />
        <StatCard label="Offers" value={counts.OFFER ?? 0} color="text-green-600" />
        <StatCard label="Rejected" value={counts.REJECTED ?? 0} color="text-red-600" />
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <FilterBar activeStatus={activeStatus} />
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Sort:</span>
          <Link
            href={`/?${status ? `status=${status}&` : ""}sort=appliedAt`}
            className={`${!sort || sort === "appliedAt" ? "font-semibold text-indigo-600" : "hover:text-gray-900"}`}
          >
            Date
          </Link>
          <Link
            href={`/?${status ? `status=${status}&` : ""}sort=company`}
            className={`${sort === "company" ? "font-semibold text-indigo-600" : "hover:text-gray-900"}`}
          >
            Company
          </Link>
        </div>
      </div>

      {/* Table */}
      {applications.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
          <p className="text-gray-500">No applications yet.</p>
          <Link
            href="/new"
            className="mt-3 inline-block text-sm text-indigo-600 hover:underline"
          >
            Add your first application →
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Company</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Role</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Status</th>
                <th className="px-4 py-3 text-left font-medium text-gray-600">Applied</th>
                <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium">
                    {app.jobUrl ? (
                      <a
                        href={app.jobUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-600 hover:underline"
                      >
                        {app.company}
                      </a>
                    ) : (
                      app.company
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{app.role}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {new Date(app.appliedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/${app.id}`}
                        className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteButton id={app.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default async function Home(props: PageProps<"/">) {
  const searchParams = await props.searchParams;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Applications</h1>
      </div>
      <Suspense fallback={<div className="text-gray-500">Loading...</div>}>
        <Dashboard searchParams={searchParams as SearchParams} />
      </Suspense>
    </div>
  );
}
