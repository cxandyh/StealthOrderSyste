"use server";

import { sendEmail } from "@/lib/email";
import { titleize } from "@/lib/format";
import { designEnquirySchema } from "@/features/design/schemas";

export type DesignEnquiryState = {
  ok: boolean;
  errors?: Record<string, string>;
  message?: string;
};

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

const COLOUR_FIELD_LABELS: Array<{ key: string; label: string }> = [
  { key: "deckColour", label: "Base colour" },
  { key: "hullColour", label: "Hull finish" },
  { key: "tapeColour", label: "Pinline" },
  { key: "tipColour1", label: "Front tip" },
  { key: "bandColour1", label: "Front band" },
  { key: "bandColour2", label: "Middle band" },
  { key: "bandColour3", label: "Back band" },
  { key: "tipColour2", label: "Back tip" },
  { key: "stripeColour1", label: "Stripe" },
];

export async function submitDesignEnquiryAction(
  _prevState: DesignEnquiryState,
  formData: FormData,
): Promise<DesignEnquiryState> {
  const parsed = designEnquirySchema.safeParse({
    model: text(formData, "model"),
    materialType: text(formData, "materialType"),
    colourType: text(formData, "colourType"),
    deckColour: text(formData, "deckColour"),
    hullColour: text(formData, "hullColour") || "No Hull Override",
    tapeColour: text(formData, "tapeColour"),
    tipColour1: text(formData, "tipColour1"),
    tipColour2: text(formData, "tipColour2"),
    bandColour1: text(formData, "bandColour1"),
    bandColour2: text(formData, "bandColour2"),
    bandColour3: text(formData, "bandColour3"),
    stripeColour1: text(formData, "stripeColour1"),
    customerName: text(formData, "customerName"),
    customerEmail: text(formData, "customerEmail"),
    phone: text(formData, "phone"),
    message: text(formData, "message"),
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !errors[field]) {
        errors[field] = issue.message;
      }
    }

    return {
      ok: false,
      errors,
      message: "Please check the highlighted fields and try again.",
    };
  }

  const data = parsed.data;
  const designLabel = titleize(data.colourType);

  const colourLines = COLOUR_FIELD_LABELS.flatMap(({ key, label }) => {
    const value = (data as Record<string, unknown>)[key];
    if (typeof value !== "string" || !value || value === "No Hull Override") {
      return [];
    }
    return [{ label, value }];
  });

  const summaryRows = [
    { label: "Model", value: data.model },
    { label: "Material", value: data.materialType },
    { label: "Design", value: designLabel },
    ...colourLines,
  ];

  const subject = `Design Your Kayak enquiry — ${data.model} (${designLabel})`;

  const textBody = [
    `New kayak design enquiry from ${data.customerName}.`,
    "",
    "Customer details",
    `  Name: ${data.customerName}`,
    `  Email: ${data.customerEmail}`,
    ...(data.phone ? [`  Phone: ${data.phone}`] : []),
    "",
    "Design",
    ...summaryRows.map((row) => `  ${row.label}: ${row.value}`),
    ...(data.message ? ["", "Message", `  ${data.message}`] : []),
    "",
    "Sent from the Design Your Kayak page.",
  ].join("\n");

  const rowsHtml = summaryRows
    .map(
      (row) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#64748b;">${row.label}</td><td style="padding:4px 0;font-weight:600;">${row.value}</td></tr>`,
    )
    .join("");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #171717; line-height: 1.6;">
      <h2 style="margin-bottom:4px;">New kayak design enquiry</h2>
      <p style="margin-top:0;color:#64748b;">Sent from the Design Your Kayak page.</p>
      <h3>Customer</h3>
      <p>
        <strong>${data.customerName}</strong><br />
        <a href="mailto:${data.customerEmail}">${data.customerEmail}</a>
        ${data.phone ? `<br />${data.phone}` : ""}
      </p>
      <h3>Design</h3>
      <table style="border-collapse:collapse;">${rowsHtml}</table>
      ${
        data.message
          ? `<h3>Message</h3><p style="white-space:pre-wrap;">${data.message}</p>`
          : ""
      }
    </div>
  `;

  const to = process.env.DESIGN_ENQUIRY_TO ?? "andy@stealthkayaks.co.nz";

  try {
    const result = await sendEmail({ to, subject, text: textBody, html: htmlBody });
    if (!result.delivered) {
      console.warn(`Design enquiry email not delivered: ${result.reason ?? "unknown reason"}`);
    }
  } catch (error) {
    console.error("Failed to send design enquiry email", error);
  }

  return {
    ok: true,
    message:
      "Thanks — we've received your design and Stealth Kayaks NZ will be in touch soon.",
  };
}
