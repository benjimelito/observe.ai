import { cva, type VariantProps } from "class-variance-authority";

/**
 * Input2 Variants
 * Extracted from: https://www.observe.ai/blog/first-call-resolution-fcr-what-it-is-why-it-matters-and-how-to-improve-it
 * Usage count: 1x
 */
export const input2Variants = cva(
  // Base styles observed
  "button-dark newsletter w-button",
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

export type Input2Variants = VariantProps<typeof input2Variants>;
