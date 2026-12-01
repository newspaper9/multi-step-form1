import { copy } from "@/components/constants";
import { StepProfile } from "./StepProfile";
import { StepSuccess } from "./StepSuccess";
import { StepSecurity } from "./StepSecurity";
import { StepPersonal } from "./StepPersonal";
import type { UseFormReturn } from "react-hook-form";
import type { RegisterValues } from "../schemas";

type RegisterStepType = {
  step: FormStep | 3;
  form: UseFormReturn<RegisterValues>;
  disabled?: boolean;
};
const stepComponents = [StepPersonal, StepSecurity, StepProfile, StepSuccess] as const;

export const RegisterStep = ({ step, form, disabled }: RegisterStepType) => {
  if (step === 3) {
    const Success = stepComponents[3];
    return <Success />;
  }

  const { title, description } = copy[step];
  const ActiveStep = stepComponents[step];

  return (
    <>
      <header className="mb-4">
        <p className="mb-2 text-xs font-semibold tracking-widest text-[#d9a2b5] uppercase">Step {step + 1} of 3</p>
        <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-2 text-xs leading-5 text-[#d9a2b5]">{description}</p>
      </header>

      <fieldset disabled={disabled} className="min-w-0">
        <ActiveStep form={form} />
      </fieldset>
    </>
  );
};
