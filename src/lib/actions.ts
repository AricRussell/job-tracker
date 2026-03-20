"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export type ApplicationStatus =
  | "APPLIED"
  | "PHONE_SCREEN"
  | "INTERVIEW"
  | "OFFER"
  | "REJECTED";

export async function createApplication(formData: FormData) {
  const company = formData.get("company") as string;
  const role = formData.get("role") as string;
  const status = (formData.get("status") as ApplicationStatus) || "APPLIED";
  const appliedAt = formData.get("appliedAt") as string;
  const jobUrl = formData.get("jobUrl") as string;
  const notes = formData.get("notes") as string;

  await db.jobApplication.create({
    data: {
      company,
      role,
      status,
      appliedAt: appliedAt ? new Date(appliedAt) : new Date(),
      jobUrl: jobUrl || null,
      notes: notes || null,
    },
  });

  revalidatePath("/");
  redirect("/");
}

export async function updateApplication(id: string, formData: FormData) {
  const company = formData.get("company") as string;
  const role = formData.get("role") as string;
  const status = formData.get("status") as ApplicationStatus;
  const appliedAt = formData.get("appliedAt") as string;
  const jobUrl = formData.get("jobUrl") as string;
  const notes = formData.get("notes") as string;

  await db.jobApplication.update({
    where: { id },
    data: {
      company,
      role,
      status,
      appliedAt: appliedAt ? new Date(appliedAt) : undefined,
      jobUrl: jobUrl || null,
      notes: notes || null,
    },
  });

  revalidatePath("/");
  revalidatePath(`/${id}`);
  redirect("/");
}

export async function deleteApplication(id: string) {
  await db.jobApplication.delete({ where: { id } });
  revalidatePath("/");
  redirect("/");
}
