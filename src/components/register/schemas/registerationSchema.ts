import { z } from "zod";

export type RegisterValues = z.infer<typeof registrationSchema>;

export type RegisterFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  profileImage: string;
};

const name = z
  .string()
  .trim()
  .min(2, "Enter at least 2 letters.")
  .regex(/^\p{L}+$/u, "Use letters only.");

const fieldValues = z.object({
  password: z
    .string()
    .min(8, "Use at least 8 characters.")
    .regex(/[A-Z]/, "Add an uppercase letter.")
    .regex(/[a-z]/, "Add a lowercase letter.")
    .regex(/[0-9]/, "Add a number.")
    .regex(/[^A-Za-z0-9\s]/, "Add a special character."),

  firstName: name,
  lastName: name,
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address.")),
  confirmPassword: z.string().min(1, "Enter your password."),
  phoneNumber: z.string().regex(/^\d{8}$/, "Enter exactly 8 digits."),
  dateOfBirth: z.iso.date("Choose a valid date."),
  profileImage: z
  .file("Choose a photo.")
  .max(1024 * 1024 * 1, "Photo must be 1 MB or smaller.")
  .mime(["image/jpeg", "image/png", "image/webp"], "Use a JPG, PNG or WebP photo."),
});

const verifyPassword = (values: z.infer<typeof fieldValues>) => values.password === values.confirmPassword;

export const registrationSchema = fieldValues.refine(verifyPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
  when: () => true,
});

export type RegistrationPayload = Omit<RegisterValues, "profileImage" | "password" | "confirmPassword"> & {
  profileImage: string;
};
