import { z } from "zod";

const optionalText = z.string().trim().optional().nullable();

export const designEnquirySchema = z
  .object({
    model: z.string().trim().min(1, "Choose a model."),
    materialType: z.string().trim().min(1, "Choose a material."),
    colourType: z.string().trim().min(1, "Choose a design."),
    deckColour: z.string().trim().min(1, "Choose a base colour."),
    hullColour: z.string().trim().min(1),
    tapeColour: z.string().trim().min(1, "Choose a pinline colour."),
    tipColour1: optionalText,
    tipColour2: optionalText,
    bandColour1: optionalText,
    bandColour2: optionalText,
    bandColour3: optionalText,
    stripeColour1: optionalText,
    customerName: z.string().trim().min(1, "Tell us your name."),
    customerEmail: z.string().trim().email("Enter a valid email address."),
    phone: optionalText,
    message: optionalText,
  })
  .superRefine((data, ctx) => {
    if (
      (data.colourType === "FADED_TIPS" || data.colourType === "PAINTED_TIPS") &&
      (!data.tipColour1 || !data.tipColour2)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Front and back tip colours are required for tip designs.",
        path: ["tipColour1"],
      });
    }

    if (data.colourType === "BANDED") {
      const hasAllBandedColours = [
        data.tipColour1,
        data.bandColour1,
        data.bandColour2,
        data.bandColour3,
        data.tipColour2,
      ].every(Boolean);

      if (!hasAllBandedColours) {
        ctx.addIssue({
          code: "custom",
          message:
            "Banded designs need front tip, front band, middle band, back band, and back tip colours.",
          path: ["bandColour1"],
        });
      }
    }

    if (
      (data.colourType === "SINGLE_RACING_STRIPE" ||
        data.colourType === "DOUBLE_RACING_STRIPE") &&
      !data.stripeColour1
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Stripe colour is required for racing stripe designs.",
        path: ["stripeColour1"],
      });
    }
  });

export type DesignEnquiryInput = z.infer<typeof designEnquirySchema>;
