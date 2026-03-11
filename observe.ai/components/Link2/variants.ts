import { cva, type VariantProps } from "class-variance-authority";

/**
 * Link2 Variants
 * Extracted from: https://observe.ai, https://www.observe.ai/real-time/knowledge-ai, https://observe.ai/about-us, https://www.observe.ai/blog/first-call-resolution-fcr-what-it-is-why-it-matters-and-how-to-improve-it, https://www.observe.ai/customers/verida, https://www.observe.ai/contact-center-glossary/sentiment-analysis
 * Usage count: 6x
 */
export const link2Variants = cva(
  // Base styles observed
  "btn-overhaul cc-fill-purple is-small w-button",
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

export type Link2Variants = VariantProps<typeof link2Variants>;
