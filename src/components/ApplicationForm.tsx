"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ALL_STATUSES, statusConfig } from "@/components/StatusBadge";

type Application = {
  id: string;
  company: string;
  role: string;
  status: string;
  appliedAt: Date;
  jobUrl: string | null;
  notes: string | null;
};

type Props = {
  application?: Application;
  action: (formData: FormData) => Promise<void>;
};

export function ApplicationForm({ application, action }: Props) {
  const [, formAction, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      await action(formData);
      return null;
    },
    null
  );

  const defaultDate = application?.appliedAt
    ? new Date(application.appliedAt).toISOString().split("T")[0]
    : new Date().toISOString().split("T")[0];

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Company <span className="text-red-500">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            required
            defaultValue={application?.company}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Acme Corp"
          />
        </div>

        <div>
          <label
            htmlFor="role"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Role <span className="text-red-500">*</span>
          </label>
          <input
            id="role"
            name="role"
            type="text"
            required
            defaultValue={application?.role}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="Software Engineer"
          />
        </div>

        <div>
          <label
            htmlFor="status"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={application?.status ?? "APPLIED"}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            {ALL_STATUSES.map((s) => (
              <option key={s} value={s}>
                {statusConfig[s].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="appliedAt"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Date Applied
          </label>
          <input
            id="appliedAt"
            name="appliedAt"
            type="date"
            defaultValue={defaultDate}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="jobUrl"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Job URL
        </label>
        <input
          id="jobUrl"
          name="jobUrl"
          type="url"
          defaultValue={application?.jobUrl ?? ""}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          placeholder="https://..."
        />
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          defaultValue={application?.notes ?? ""}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          placeholder="Recruiter name, interview details, next steps..."
        />
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {pending ? "Saving..." : application ? "Save Changes" : "Add Application"}
        </button>
        <Link
          href="/"
          className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
