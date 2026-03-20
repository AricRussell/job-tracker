"use client";

import { useActionState } from "react";
import { deleteApplication } from "@/lib/actions";

export function DeleteButton({ id }: { id: string }) {
  const deleteWithId = deleteApplication.bind(null, id);
  const [, formAction, pending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      await deleteWithId();
      return null;
    },
    null
  );

  return (
    <form action={formAction}>
      <button
        type="submit"
        disabled={pending}
        onClick={(e) => {
          if (!confirm("Delete this application?")) e.preventDefault();
        }}
        className="rounded-lg border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors"
      >
        {pending ? "Deleting..." : "Delete"}
      </button>
    </form>
  );
}
