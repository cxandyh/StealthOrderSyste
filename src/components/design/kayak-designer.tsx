"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";

import {
  submitDesignEnquiryAction,
  type DesignEnquiryState,
} from "@/features/design/actions";
import {
  COLOUR_TYPE_COPY,
  COLOUR_TYPES,
  MATERIAL_TYPES,
  MODEL_SUGGESTIONS,
} from "@/features/orders/constants";
import { HullOverrideInput, PaletteColourInput } from "@/components/orders/colour-inputs";
import { KayakPreview } from "@/components/orders/kayak-preview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const INITIAL_STATE: DesignEnquiryState = { ok: false };

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="text-xs font-medium text-red-600">{message}</p>;
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button className="w-full sm:w-auto" disabled={pending} type="submit">
      {pending ? "Sending..." : "Send my design enquiry"}
    </Button>
  );
}

export function KayakDesigner() {
  const [state, formAction] = useActionState(submitDesignEnquiryAction, INITIAL_STATE);

  const [model, setModel] = useState<string>(MODEL_SUGGESTIONS[0]);
  const [materialType, setMaterialType] = useState<string>(MATERIAL_TYPES[0]);
  const [colourType, setColourType] = useState<string>("PLAIN");
  const [deckColour, setDeckColour] = useState("");
  const [hullColour, setHullColour] = useState("No Hull Override");
  const [tapeColour, setTapeColour] = useState("");
  const [tipColour1, setTipColour1] = useState("");
  const [tipColour2, setTipColour2] = useState("");
  const [bandColour1, setBandColour1] = useState("");
  const [bandColour2, setBandColour2] = useState("");
  const [bandColour3, setBandColour3] = useState("");
  const [stripeColour1, setStripeColour1] = useState("");

  const colourTypeCopy = COLOUR_TYPE_COPY[colourType] ?? COLOUR_TYPE_COPY.PLAIN;
  const usesTips = colourType === "FADED_TIPS" || colourType === "PAINTED_TIPS";
  const usesBands = colourType === "BANDED";
  const usesStripe =
    colourType === "SINGLE_RACING_STRIPE" || colourType === "DOUBLE_RACING_STRIPE";
  const previewAccents = [
    tipColour1,
    tipColour2,
    bandColour1,
    bandColour2,
    bandColour3,
    stripeColour1,
  ].filter(Boolean);

  const errors = state.errors ?? {};

  if (state.ok) {
    const summaryRows: Array<[string, string]> = [
      ["Model", model],
      ["Material", materialType],
      ["Design", colourTypeCopy.title],
      ["Base colour", deckColour],
      ...(hullColour && hullColour !== "No Hull Override"
        ? ([["Hull finish", hullColour]] as Array<[string, string]>)
        : []),
      ["Pinline", tapeColour],
      ...previewAccents.map((value, index) => [`Accent ${index + 1}`, value] as [string, string]),
    ];

    return (
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-teal-200 bg-teal-50/60 p-8 text-center shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
          Enquiry received
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-slate-950">
          Your design is on its way to us
        </h2>
        <p className="mt-3 text-sm text-slate-600">{state.message}</p>
        <div className="mt-6 rounded-2xl bg-white p-5 text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Your design
          </p>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            {summaryRows.map(([label, value]) => (
              <div className="flex items-center justify-between gap-3" key={label}>
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="text-sm font-medium text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Want to try another combination?{" "}
          <a className="font-medium text-teal-700 underline" href="/design-your-kayak">
            Start a new design
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
      <form action={formAction} className="space-y-8">
        {/* Hidden mirrors so server action receives current selections */}
        <input name="model" type="hidden" value={model} />
        <input name="materialType" type="hidden" value={materialType} />
        <input name="colourType" type="hidden" value={colourType} />

        <div className="space-y-4 rounded-3xl border border-slate-200 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Your kayak
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Pick a model, material, and one Stealth design pattern.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="model">Model</Label>
              <select
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                id="model"
                onChange={(event) => setModel(event.target.value)}
                value={model}
              >
                {MODEL_SUGGESTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <FieldError message={errors.model} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="materialType">Material</Label>
              <select
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                id="materialType"
                onChange={(event) => setMaterialType(event.target.value)}
                value={materialType}
              >
                {MATERIAL_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <FieldError message={errors.materialType} />
            </div>
            <div className="space-y-2 lg:col-span-2">
              <Label htmlFor="colourType">Design</Label>
              <select
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                id="colourType"
                onChange={(event) => setColourType(event.target.value)}
                value={colourType}
              >
                {COLOUR_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500">{colourTypeCopy.description}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-3xl border border-slate-200 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Base and finish
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Pick from the Stealth palette, or choose &ldquo;Quote for Custom Colour&rdquo; to
              describe your own.
            </p>
          </div>
          <div className="grid gap-5">
            <div className="space-y-2">
              <PaletteColourInput
                id="deckColour"
                label="Base colour"
                name="deckColour"
                onChange={setDeckColour}
                required
                value={deckColour}
              />
              <FieldError message={errors.deckColour} />
            </div>
            <HullOverrideInput onChange={setHullColour} value={hullColour} />
            <div className="space-y-2">
              <PaletteColourInput
                id="tapeColour"
                label="Pinline colour"
                name="tapeColour"
                onChange={setTapeColour}
                required
                value={tapeColour}
              />
              <FieldError message={errors.tapeColour} />
            </div>
          </div>
        </div>

        {colourType !== "PLAIN" ? (
          <div className="space-y-4 rounded-3xl border border-amber-200 bg-amber-50/70 p-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
                {colourTypeCopy.title} colours
              </p>
              <p className="mt-2 text-sm text-amber-900">{colourTypeCopy.description}</p>
            </div>

            {usesTips ? (
              <div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-2">
                  <PaletteColourInput
                    id="tipColour1"
                    label="Front tip colour"
                    name="tipColour1"
                    onChange={setTipColour1}
                    required
                    value={tipColour1}
                  />
                  <FieldError message={errors.tipColour1} />
                </div>
                <PaletteColourInput
                  id="tipColour2"
                  label="Back tip colour"
                  name="tipColour2"
                  onChange={setTipColour2}
                  required
                  value={tipColour2}
                />
              </div>
            ) : null}

            {usesBands ? (
              <div className="grid gap-5 lg:grid-cols-2">
                <PaletteColourInput
                  id="tipColour1"
                  label="Front tip colour"
                  name="tipColour1"
                  onChange={setTipColour1}
                  required
                  value={tipColour1}
                />
                <div className="space-y-2">
                  <PaletteColourInput
                    id="bandColour1"
                    label="Front band colour"
                    name="bandColour1"
                    onChange={setBandColour1}
                    required
                    value={bandColour1}
                  />
                  <FieldError message={errors.bandColour1} />
                </div>
                <PaletteColourInput
                  id="bandColour2"
                  label="Middle band colour"
                  name="bandColour2"
                  onChange={setBandColour2}
                  required
                  value={bandColour2}
                />
                <PaletteColourInput
                  id="bandColour3"
                  label="Back band colour"
                  name="bandColour3"
                  onChange={setBandColour3}
                  required
                  value={bandColour3}
                />
                <PaletteColourInput
                  id="tipColour2"
                  label="Back tip colour"
                  name="tipColour2"
                  onChange={setTipColour2}
                  required
                  value={tipColour2}
                />
              </div>
            ) : null}

            {usesStripe ? (
              <div className="space-y-2">
                <PaletteColourInput
                  description={
                    colourType === "DOUBLE_RACING_STRIPE"
                      ? "This colour applies to both stripes."
                      : undefined
                  }
                  id="stripeColour1"
                  label="Stripe colour"
                  name="stripeColour1"
                  onChange={setStripeColour1}
                  required
                  value={stripeColour1}
                />
                <FieldError message={errors.stripeColour1} />
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="space-y-4 rounded-3xl border border-slate-200 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Your details
            </p>
            <p className="mt-2 text-sm text-slate-600">
              We&rsquo;ll use these to send you a quote for your design.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="customerName">Name</Label>
              <Input id="customerName" name="customerName" placeholder="Your name" />
              <FieldError message={errors.customerName} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customerEmail">Email</Label>
              <Input
                id="customerEmail"
                name="customerEmail"
                placeholder="you@example.com"
                type="email"
              />
              <FieldError message={errors.customerEmail} />
            </div>
            <div className="space-y-2 lg:col-span-2">
              <Label htmlFor="phone">Phone (optional)</Label>
              <Input id="phone" name="phone" placeholder="Best contact number" />
            </div>
            <div className="space-y-2 lg:col-span-2">
              <Label htmlFor="message">Message (optional)</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Anything else we should know about your build?"
                rows={3}
              />
            </div>
          </div>
        </div>

        {state.message && !state.ok ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.message}
          </p>
        ) : null}

        <SubmitButton />
      </form>

      <div className="space-y-4 xl:sticky xl:top-8 xl:self-start">
        <KayakPreview
          accentColours={previewAccents}
          colourType={colourType}
          deckColour={deckColour}
          hullColour={hullColour}
          materialType={materialType}
          model={model}
          tapeColour={tapeColour}
        />
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50/80 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            How it works
          </p>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p>Choose your model and design, then set the colours for each part.</p>
            <p>The preview updates live so you can see your kayak come together.</p>
            <p>Send the enquiry and we&rsquo;ll come back to you with a quote.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
