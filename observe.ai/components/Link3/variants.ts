import { cva, type VariantProps } from "class-variance-authority";

/**
 * Link3 Variants
 * Extracted from: https://observe.ai, https://www.observe.ai/real-time/knowledge-ai
 * Usage count: 2x
 */
export const link3Variants = cva(
  // Base styles observed
  "btn-overhaul cc-fill-purple w-button",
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

export type Link3Variants = VariantProps<typeof link3Variants>;
