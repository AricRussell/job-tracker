import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ApplicationForm } from "@/components/ApplicationForm";
import { updateApplication } from "@/lib/actions";
import { DeleteButton } from "@/components/DeleteButton";

export default async function EditApplicationPage(
  props: PageProps<"/[id]">
) {
  const { id } = await props.params;

  const application = await db.jobApplication.findUnique({ where: { id } });

  if (!application) notFound();

  const updateWithId = updateApplication.bind(null, id);

  return (
    <div className="max-w-2xl">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Edit Application</h1>
          <p className="mt-1 text-sm text-gray-500">
            {application.company} — {application.role}
          </p>
        </div>
        <DeleteButton id={id} />
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <ApplicationForm application={application} action={updateWithId} />
      </div>
    </div>
  );
}
