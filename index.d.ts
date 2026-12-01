import type { RegisterValues } from "@/components/register/schemas";
import type { Control, FieldPath } from "react-hook-form";

declare global {

  type RegisterValues = z.infer<typeof registrationSchema>;

  type FormStep = 0 | 1 | 2;

  type ApiError = { error: string };

  type UploadedImageType = {
    file: File;
    pathname: string;
  };

  type RegistrationFieldProps<Name extends FieldPath<RegisterValues>> = { control: Control<RegisterValues>; name: Name };
}
