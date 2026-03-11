import * as React from "react";
import { cn } from "@/lib/utils";
import { input1Variants, type Input1Variants } from "./variants";

/**
 * Input1
 * 
 * Extracted from source site.
 * Original structure:
 * <input class="text-field-3-copy w-input" maxlength="256" name="email-2" data-name="Email 2" placeholder="WORK EMAIL " type="email" id="email-2" required="">
 * 
 * Observed on: https://www.observe.ai/blog/first-call-resolution-fcr-what-it-is-why-it-matters-and-how-to-improve-it
 * Usage count: 1x
 */
export interface Input1Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Input1Variants {}

export const Input1 = React.forwardRef<HTMLDivElement, Input1Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(input1Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Input1.displayName = "Input1";
