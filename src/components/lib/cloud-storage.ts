"use server";
import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { RegisterFormValues, RegisterValues } from "@/components/register/schemas";

// export const uploadProfileImage = async (file: File): Promise<string> => {
//   const id = randomUUID();

//   const blob = await put(`profile-images/${id}`, file, { access: "private", contentType: file.type });

//   return blob.pathname;
// };

export const saveValues = async (values: RegisterFormValues): Promise<void> => {
  const registration = {
    ...values,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };
  await put(`users/${registration.id}.json`, JSON.stringify(registration), { access: "private", contentType: "application/json" });
};
//   await put(`registrations/${registration.id}.json`, JSON.stringify(registration), {
//     access: "private",
//     contentType: "application/json",
//   });
// };

export const uploadProfileImage = async (file: File) => {
  const filename = randomUUID();
  const result = await put(`upload-images/${filename}`, file, { access: "private", contentType: file.type });
  return result.pathname;
};
