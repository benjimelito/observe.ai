import * as React from "react";
import { cn } from "@/lib/utils";
import { link2Variants, type Link2Variants } from "./variants";

/**
 * Link2
 * 
 * Extracted from source site.
 * Original structure:
 * <a href="https://observe.ai/demo" class="btn-overhaul cc-fill-purple is-small w-button">Get a demo</a>
 * 
 * Observed on: https://observe.ai, https://www.observe.ai/real-time/knowledge-ai, https://observe.ai/about-us, https://www.observe.ai/blog/first-call-resolution-fcr-what-it-is-why-it-matters-and-how-to-improve-it, https://www.observe.ai/customers/verida, https://www.observe.ai/contact-center-glossary/sentiment-analysis
 * Usage count: 6x
 */
export interface Link2Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Link2Variants {}

export const Link2 = React.forwardRef<HTMLDivElement, Link2Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(link2Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Link2.displayName = "Link2";
