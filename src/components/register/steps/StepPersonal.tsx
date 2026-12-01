"use client";

import { NameInput } from "../input/NameInput";
import { EmailInput } from "../input/EmailInput";
// import { getDefaultClassNames } from "react-day-picker";

import type { UseFormReturn } from "react-hook-form";
import type { RegisterValues } from "../schemas";

type StepPersonalProps = {
  form: UseFormReturn<RegisterValues>;
};


export const StepPersonal=({form}: StepPersonalProps)=>{
  return (
  <div className="space-y-5">
    <div className="grid gap-5 sm:grid-cols-2">
      <NameInput control={form.control} name="firstName" />
      <NameInput control={form.control} name="lastName" />
    </div>
    <EmailInput control={form.control} name="email" />
  </div>
);
};


