import { ApplicationForm } from "@/components/ApplicationForm";
import { createApplication } from "@/lib/actions";

export default function NewApplicationPage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Add Application</h1>
        <p className="mt-1 text-sm text-gray-500">Track a new job application.</p>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <ApplicationForm action={createApplication} />
      </div>
    </div>
  );
}
