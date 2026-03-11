import { cva, type VariantProps } from "class-variance-authority";

/**
 * Button3 Variants
 * Extracted from: https://www.observe.ai/customers/verida
 * Usage count: 1x
 */
export const button3Variants = cva(
  // Base styles observed
  "ytp-button ytp-share-button ytp-show-share-title ytp-share-button-visible",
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

export type Button3Variants = VariantProps<typeof button3Variants>;
