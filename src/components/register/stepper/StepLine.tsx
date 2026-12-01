// import { cn } from "@/lib/utils";
// import {fi} from "date-fns/locate";
// type StepLineProps={
//     filled:boolean
// };
// export const StepLine=({ filled}: StepLineProps)=>{
//     return <div className={cn("origin-left flex-1 h-1 transition duration-300 bg-[#c5a6ff]", filled ? "scale-x-100": "scale-x-0")}/>;
// }

import { cn } from "@/components/lib/utils";

export const StepConnector = ({ filled }: { filled: boolean }) => <span className={cn("flex-1 origin-left bg-[#d9a2b5] transition-transform duration-300", filled ? "scale-x-100" : "scale-x-0")} />;
