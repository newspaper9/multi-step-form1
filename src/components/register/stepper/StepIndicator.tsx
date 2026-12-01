// import {Icon, LucideIcon} from "lucide-react";
// import {Check} from "lucide-react";
// import {cn} from "cn";

// type StepIndicator={
//     label:string;
//     number:number;
//     step:number;
//     icon:LucideIcon;
// };
// export const StepIndicator=({ icon, label, number, step}: StepIndicator)=>{
//     return(
//         <div className="flex flex-col items-center first:items-start last:items-end text-white">
//             <span className={cn("size-6 rounded-full justify-center flex", step> number ? "bg-[#c5a6ff]": "bg-[#16121D]")}>{step>number ? Check /> :number}</span>
//         <span className="items-center flex text-xs mt-2.5 text-[#c3b7d4] justify-center gap-x-1.5">
//             <Icon size={16} />
//             <span>{label}</span>

//         </span>

//         </div>
//     );
// };

"use client";

import { cn } from "@/components/lib/utils";
import { STEPS } from "@/components/constants/steps";
import { Check } from "lucide-react";

type StepIndicatorProps = { step: number; number: 1 | 2 | 3 };

export const StepIndicator = ({ step, number }: StepIndicatorProps) => {
  const { label, icon: Icon } = STEPS[number - 1];

  return (
    <li className="flex flex-col items-center gap-2.5 first:items-start last:items-end">
      <span className={cn("relative z-10 grid size-8 place-items-center rounded-full border border-[#49375c] text-xs font-semibold", step >= number ? "border-[#d9a2b5] bg-[#d9a2b5] text-[#211030] shadow-[0_0_14px_#bc84ff50]" : "border-[#49375c] bg-[#16121d] text-[#c3b7d4]")}>{step > number ? <Check size={15} /> : number}</span>
      <span className={cn("flex items-center gap-1.5 text-xs", step === number ? "font-semibold text-[#f6f2ff]" : "text-[#c3b7d4]")}>
        <Icon size={12} />
        {label}
      </span>
    </li>
  );
};
