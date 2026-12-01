// "use client";

// import { useForm } from "react-hook-form";
// import { Stepper } from "../stepper/Stepper";
// import { defaults, fields } from "@/components/constants";
// import { Button } from "@/components/ui/button";
// import { registrationSchema } from "@/components/register/schemas";
// import { RegisterActions } from "./RegisterActions";
// import { useEffect, useRef, useState } from "react";
// import { RegisterStep } from "../steps/RegisterStep";
// import { RegisterSkeleton } from "./RegisterSkeleton";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { AlertCircle, ArrowRight } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import { saveProfile, uploadProfileImage } from "@/components/lib/cloud-storage";
// import { clearDraft, loadDraft, saveDraft } from "@/components/lib/registration-progress";

// export const RegisterForm = () => {
//   const form = useForm<RegisterValues>({
//     resolver: zodResolver(registrationSchema),
//     mode: "onChange",
//     defaultValues: defaults,

//  const [step,setStep]=useState<FormStep |3>(0);

//  const submit = async (values: RegisterValues) => {
//   setStep(3);
//  };
//  const startOver=()=>{
//   setStep(0);

//  };
//    useEffect(() => {
//     const savedValues = loadDraft();
//     if (savedValues) {
//       form.reset({ ...defaults, ...savedValues.values });
//        setStep(savedValues.step);
//      }
//   }, []);

//   const restoreProgress = () => {
//     const draft = loadDraft();
//     if (draft) {
//       reset({ ...defaults, ...draft.values });
//       setStep(draft.step);
//     }
//     setIsHydrating(false);
//   };

//   // eslint-disable-next-line react-hooks/set-state-in-effect
//   useEffect(restoreProgress, [reset]);

//   const focusStep = () => {
//     if (!isHydrating && step !== 3) setFocus(fields[step][0]);
//   };

//   useEffect(focusStep, [isHydrating, step, setFocus]);

// const submit = async (values: RegisterValues) => {
//   const uploadedImage = values.profileImage;

//   const imagePathname = await uploadProfileImage(uploadedImage);

//   const { email, firstName, lastName, phoneNumber, dateOfBirth } = values;

//   await saveProfile({
//     email,
//     firstName,
//     lastName,
//     phoneNumber,
//     dateOfBirth,
//     profileImage: imagePathname,
//   });

// setStep(3);
// };

//   const startOver = () => {
//     setStep(0);
//   };

//   const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
//      event.preventDefault();

//     const nextStep= step === 0 ? 1 : 2;
//     setStep(nextStep);
//   };
// };

// if (step === 2) {
//   return form.handleSubmit(submit, (errors) => {
//     console.log("Validation errors:", errors);
//   })(event);

// const valid = await form.trigger(fields[step], { shouldFocus: true });
// console.log("step", step, "valid", valid, form.formState.errors);
// if (!valid) return;

//   const nextStep = step === 0 ? 1 : 2;
//   saveDraft(nextStep, form.getValues());
//   setStep(nextStep);
// };

// const handleBack = () => {
//   setStep(step === 2 ? 1 : 0);
// };

// if (isHydrating) return <RegisterSkeleton />;

//   return (
//     <Card className="relative gap-0 rounded-[20px] border-[#ddc2ff5c] bg-transparent py-0">
//       <CardContent className="p-4 sm:p-6">
//         <Stepper step={step + 1} />

//         <form noValidate onSubmit={handleSubmit}>
//           <RegisterStep step={step} form={form} disabled={isSubmitting} />
//           {error && (
//             <div className="flex gap-2 p-3 mt-5 text-xs border rounded-lg border-[#49375c] border-[#ff92a7]/20 bg-[#ff92a7]/5 text-[#ff92a7]">
//               <AlertCircle className="size-4 shrink-0" />
//               {error}
//             </div>
//           )}
//           {step === 3 ? (
//             <Button type="button" onClick={startOver} className="h-11 w-full bg-[#9202CF] text-[#ffffff]">
//               Start over
//               <ArrowRight className="shrink-0" size={16} />
//             </Button>
//           ) : (
//             <RegisterActions step={step} loading={form.formState.isSubmitting} onBack={handleBack} />
//           )}
//         </form>
//       </CardContent>
//     </Card>
//   );
// };

//   // const uploadedImage = values.profileImage;

//   // const imagePathname = await uploadProfileImage(uploadedImage);

//   // const { email, firstName, lastName, phoneNumber, dateOfBirth } = values;

//   // await saveProfile({
//   //   email,
//   //   firstName,
//   //   lastName,
//   //   phoneNumber,
//   //   dateOfBirth,
//   //   profileImage: imagePathname,
//   });

//   // const [isHydrating, setIsHydrating] = useState(true);
//   // const [error, setError] = useState("");
//   // const [step, setStep] = useState<FormStep | 3>(0);
//   // // const uploadedImage = useRef<UploadedImageType | null>(null);

//   // const { reset, setFocus } = form;
//   // const { isSubmitting } = form.formState;

// "use client";

// import { useForm } from "react-hook-form";
// import { Stepper } from "../stepper/Stepper";
// import { defaults, fields } from "@/components/constants";
// import { Button } from "@/components/ui/button";
// import { registrationSchema } from "@/components/register/schemas";
// import { RegisterActions } from "./RegisterActions";
// import { useEffect, useState } from "react";
// import { RegisterStep } from "../steps/RegisterStep";
// import { RegisterSkeleton } from "./RegisterSkeleton";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { AlertCircle, ArrowRight } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import { saveValues, uploadProfileImage } from "@/components/lib/cloud-storage";
// import { clearDraft, loadDraft, saveDraft } from "@/components/lib/registration-progress";

// export const RegisterForm = () => {
//   const form = useForm<RegisterValues>({
//     resolver: zodResolver(registrationSchema),
//     mode: "onChange",
//     defaultValues: defaults,
//   });

//   const [isHydrating, setIsHydrating] = useState(true);
//   const [error, setError] = useState("");
//   const [step, setStep] = useState<FormStep | 3>(0);

//   const { reset, setFocus } = form;
//   const { isSubmitting } = form.formState;

//   const restoreProgress = () => {
//     const draft = loadDraft();
//     if (draft) {
//       reset({ ...defaults, ...draft.values });
//       setStep(draft.step);
//     }
//     setIsHydrating(false);
//   };

//   // eslint-disable-next-line react-hooks/set-state-in-effect
//   useEffect(restoreProgress, [reset]);

//   const focusStep = () => {
//     if (!isHydrating && step !== 3) setFocus(fields[step][0]);
//   };

//   useEffect(focusStep, [isHydrating, step, setFocus]);

//   const submit = async (values: RegisterValues) => {
//     try {
//       // setError("");

//       // const imagePathname = await uploadProfileImage(values.profileImage);

//       // const { email, firstName, lastName, phoneNumber, dateOfBirth } = values;
//       const uploadedImage = values.profileImage;
//       const imagePathname = await uploadProfileImage(uploadedImage);
//       const { email, firstName, lastName, phoneNumber, dateOfBirth } = values;
//       await saveValues({ email, firstName, lastName, phoneNumber, dateOfBirth, profileImage: imagePathname });

//       clearDraft();
//       form.reset(defaults);
//       setStep(3);
//     } catch (e) {
//       console.error("Submit failed:", e);
//       setError(e instanceof Error ? e.message : "Something went wrong");
//       // }
//     }

//     const startOver = () => {
//       setStep(0);
//     };

//     const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
//       event.preventDefault();
//       if (isSubmitting || step === 3) return;

//       if (step === 2) {
//         await form.handleSubmit(submit)();
//         return;
//       }

//       const valid = await form.trigger(fields[step], { shouldFocus: true });
//       if (!valid) return;

//       const nextStep = step === 0 ? 1 : 2;
//       saveDraft(nextStep, form.getValues());
//       setStep(nextStep);
//     };

//     const handleBack = () => {
//       setError("");
//       setStep(step === 2 ? 1 : 0);
//     };

//     if (isHydrating) return <RegisterSkeleton />;

//     return (
//       <Card className="relative gap-0 rounded-[20px] border-[#ddc2ff5c] bg-transparent py-0">
//         <CardContent className="p-4 sm:p-6">
//           <Stepper step={step + 1} />

//           <form noValidate onSubmit={handleSubmit}>
//             <RegisterStep step={step} form={form} disabled={isSubmitting} />
//             {error && (
//               <div className="flex gap-2 p-3 mt-5 text-xs border rounded-lg border-[#ff92a7]/20 bg-[#ff92a7]/5 text-[#ff92a7]">
//                 <AlertCircle className="size-4 shrink-0" />
//                 {error}
//               </div>
//             )}
//             {step === 3 ? (
//               <Button type="button" onClick={startOver} className="h-11 w-full bg-[#9202CF] text-[#ffffff]">
//                 Start over
//                 <ArrowRight className="shrink-0" size={16} />
//               </Button>
//             ) : (
//               <RegisterActions step={step} loading={isSubmitting} onBack={handleBack} />
//             )}
//           </form>
//         </CardContent>
//       </Card>
//     );
//   };
// };

"use client";

import { useForm } from "react-hook-form";
import { Stepper } from "../stepper/Stepper";
import { defaults, fields } from "@/components/constants";
import { Button } from "@/components/ui/button";
import { registrationSchema } from "@/components/register/schemas";
import { RegisterActions } from "./RegisterActions";
import { useEffect, useState } from "react";
import { RegisterStep } from "../steps/RegisterStep";
import { RegisterSkeleton } from "./RegisterSkeleton";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { saveValues, uploadProfileImage } from "@/components/lib/cloud-storage";
import { clearDraft, loadDraft, saveDraft } from "@/components/lib/registration-progress";

export const RegisterForm = () => {
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: defaults,
  });

  const [isHydrating, setIsHydrating] = useState(true);
  const [error, setError] = useState("");
  const [step, setStep] = useState<FormStep | 3>(0);

  const { reset, setFocus } = form;
  const { isSubmitting } = form.formState;
  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      const { profileImage, ...rest } = draft.values ?? {};
      reset({ ...defaults, ...rest });
      setStep(draft.step);
    }
    setIsHydrating(false);
  }, [reset]);
  const restoreProgress = () => {
    setIsHydrating(false);
  };

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(restoreProgress, [reset]);

  const focusStep = () => {
    if (!isHydrating && step !== 3) setFocus(fields[step][0]);
  };

  useEffect(focusStep, [isHydrating, step, setFocus]);

  const submit = async (values: RegisterValues) => {
    try {
      // setError("");

      // const imagePathname = await uploadProfileImage(values.profileImage);

      // const { email, firstName, lastName, phoneNumber, dateOfBirth } = values;
      const uploadedImage = values.profileImage;
      const imagePathname = await uploadProfileImage(uploadedImage);
      const { email, firstName, lastName, phoneNumber, dateOfBirth } = values;
      await saveValues({ email, firstName, lastName, phoneNumber, dateOfBirth, profileImage: imagePathname });

      clearDraft();
      form.reset(defaults);
      setStep(3);
    } catch (e) {
      console.error("Submit failed:", e);
      setError(e instanceof Error ? e.message : "Something went wrong");
      // }
    }
  };

  const startOver = () => {
    clearDraft();
    form.reset(defaults);
    setStep(0);
  };
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || step === 3) return;

    if (step === 2) {
      await form.handleSubmit(submit)();
      return;
    }

    const valid = await form.trigger(fields[step], { shouldFocus: true });
    if (!valid) return;

    const nextStep = step === 0 ? 1 : 2;
    saveDraft(nextStep, form.getValues());
    setStep(nextStep);
  };

  const handleBack = () => {
    setError("");
    setStep(step === 2 ? 1 : 0);
  };

  if (isHydrating) return <RegisterSkeleton />;

  return (
    <Card className="relative gap-0 rounded-[20px] border-[#ddc2ff5c] bg-transparent py-0">
      <CardContent className="p-4 sm:p-6">
        <Stepper step={step + 1} />

        <form noValidate onSubmit={handleSubmit}>
          <RegisterStep step={step} form={form} disabled={isSubmitting} />
          {error && (
            <div className="flex gap-2 p-3 mt-5 text-xs border rounded-lg border-[#ff92a7]/20 bg-[#ff92a7]/5 text-[#ff92a7]">
              <AlertCircle className="size-4 shrink-0" />
              {error}
            </div>
          )}
          {step === 3 ? (
            <Button type="button" onClick={startOver} className="h-11 w-full bg-[#d9a2b5] text-[#ffffff]">
              Start over
              <ArrowRight className="shrink-0" size={16} />
            </Button>
          ) : (
            <RegisterActions step={step} loading={isSubmitting} onBack={handleBack} />
          )}
        </form>
      </CardContent>
    </Card>
  );
};
