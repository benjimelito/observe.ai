import * as React from "react";
import { cn } from "@/lib/utils";
import { link3Variants, type Link3Variants } from "./variants";

/**
 * Link3
 * 
 * Extracted from source site.
 * Original structure:
 * <a href="https://observe.ai/demo" class="btn-overhaul cc-fill-purple w-button">Get started</a>
 * 
 * Observed on: https://observe.ai, https://www.observe.ai/real-time/knowledge-ai
 * Usage count: 2x
 */
export interface Link3Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Link3Variants {}

export const Link3 = React.forwardRef<HTMLDivElement, Link3Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(link3Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Link3.displayName = "Link3";
