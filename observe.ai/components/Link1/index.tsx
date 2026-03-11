import * as React from "react";
import { cn } from "@/lib/utils";
import { link1Variants, type Link1Variants } from "./variants";

/**
 * Link1
 * 
 * Extracted from source site.
 * Original structure:
 * <a href="https://www.observe.ai/blog/observe-ai-named-a-leader-in-the-cmp-research-prism-report-for-conversational-ivr-with-voiceai" class="btn-overhaul w-button" tabindex="0">Read it now</a>
 * 
 * Observed on: https://observe.ai, https://www.observe.ai/real-time/knowledge-ai, https://observe.ai/about-us, https://www.observe.ai/blog/first-call-resolution-fcr-what-it-is-why-it-matters-and-how-to-improve-it, https://www.observe.ai/customers/verida, https://www.observe.ai/contact-center-glossary/sentiment-analysis
 * Usage count: 6x
 */
export interface Link1Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Link1Variants {}

export const Link1 = React.forwardRef<HTMLDivElement, Link1Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(link1Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Link1.displayName = "Link1";
