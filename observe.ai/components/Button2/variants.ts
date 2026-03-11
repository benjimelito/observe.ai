import { cva, type VariantProps } from "class-variance-authority";

/**
 * Button2 Variants
 * Extracted from: https://www.observe.ai/customers/verida
 * Usage count: 1x
 */
export const button2Variants = cva(
  // Base styles observed
  "ytp-watch-later-button ytp-button ytp-show-watch-later-title",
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

export type Button2Variants = VariantProps<typeof button2Variants>;
