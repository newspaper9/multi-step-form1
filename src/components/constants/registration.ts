import { file } from "zod";
import { uploadProfileImage } from "../lib/cloud-storage";

export const fields = [
  ["firstName", "lastName", "email"],
  ["password", "confirmPassword"],
  ["phoneNumber", "dateOfBirth", "profileImage"],
] as const;
export const defaults = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
  dateOfBirth: "",
  profileImage: undefined,
};
