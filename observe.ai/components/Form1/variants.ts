import { cva, type VariantProps } from "class-variance-authority";

/**
 * Form1 Variants
 * Extracted from: https://www.observe.ai/blog/first-call-resolution-fcr-what-it-is-why-it-matters-and-how-to-improve-it
 * Usage count: 1x
 */
export const form1Variants = cva(
  // Base styles observed
  "newletter-subscription-article-page form-2",
  {
    variants: {
      variant: {
        default: "",
        // Add more variants based on observed patterns
      },
      size: {
        default: "",
        // Add size variants if detected
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type Form1Variants = VariantProps<typeof form1Variants>;
