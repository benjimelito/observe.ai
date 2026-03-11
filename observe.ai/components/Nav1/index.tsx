import * as React from "react";
import { cn } from "@/lib/utils";
import { nav1Variants, type Nav1Variants } from "./variants";

/**
 * Nav1
 * 
 * Extracted from source site.
 * Original structure:
 * <nav role="navigation" class="nav-menu w-nav-menu"><div data-delay="0" data-hover="false" class="observe-nav-dropdown w-dropdown"><div class="dropdown--toggle w-dropdown-toggle" id="w-dropdown-toggle-
 * 
 * Observed on: https://observe.ai, https://www.observe.ai/real-time/knowledge-ai, https://observe.ai/about-us, https://www.observe.ai/blog/first-call-resolution-fcr-what-it-is-why-it-matters-and-how-to-improve-it, https://www.observe.ai/customers/verida, https://www.observe.ai/contact-center-glossary/sentiment-analysis
 * Usage count: 6x
 */
export interface Nav1Props
  extends React.HTMLAttributes<HTMLDivElement>,
    Nav1Variants {}

export const Nav1 = React.forwardRef<HTMLDivElement, Nav1Props>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(nav1Variants({ variant, size, className }))}
        {...props}
      />
    );
  }
);

Nav1.displayName = "Nav1";
