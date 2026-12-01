// import { StepLine } from "./StepLine";
// import { StepIndicator } from "./StepIndicator";
// import { STEPS } from "../../../constants/steps";

// type StepperProps = {
//   step: number;
// };

// export const Stepper = ({ step }: StepperProps) => {
//   return (
//     <div className="relative h-10 w-full">
//       <div className="absolute top-2.5 flex bg-[#49375c] h-0.5 w-full">
//         <StepLine filled={step > 1} />
//         <StepLine filled={step > 2} />
//       </div>
//       <div className="absolute flex w-full items-center justify-between">
//         {STEPS.map(({ Icon, label }, index) => (
//           <StepIndicator key={index} icon={Icon} label={label} number={index + 1} step={step} />
//         ))}
//       </div>
//     </div>
//   );
// };
import { StepConnector } from "./StepLine";
import { StepIndicator } from "./StepIndicator";

export const Stepper = ({ step }: { step: number }) => (
  <nav className="relative mb-6">
    <div className="absolute inset-x-4 top-4 flex h-0.5 bg-[#49375c]">
      <StepConnector filled={step > 1} />
      <StepConnector filled={step > 2} />
    </div>
    <ol className="grid grid-cols-3">
      <StepIndicator step={step} number={1} />
      <StepIndicator step={step} number={2} />
      <StepIndicator step={step} number={3} />
    </ol>
  </nav>
);