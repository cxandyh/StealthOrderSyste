"use client";

import { useState } from "react";

import { HULL_OVERRIDE_OPTIONS, STANDARD_COLOUR_OPTIONS } from "@/features/orders/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const CUSTOM_COLOUR_LABEL = "Quote for Custom Colour";

export const PRESET_COLOUR_OPTIONS = STANDARD_COLOUR_OPTIONS.filter(
  (option) => option.swatch !== "transparent",
);

export function isPresetColour(value?: string | null) {
  return PRESET_COLOUR_OPTIONS.some((option) => option.value === value);
}

export function PaletteColourInput({
  description,
  id,
  label,
  name,
  onChange,
  required,
  value,
}: {
  description?: string;
  id: string;
  label: string;
  name: string;
  onChange: (value: string) => void;
  required?: boolean;
  value?: string | null;
}) {
  const [isCustomSelected, setIsCustomSelected] = useState(
    Boolean(value) && !isPresetColour(value),
  );

  const selectedValue = value ?? "";

  return (
    <div className="space-y-3">
      <input name={name} type="hidden" value={selectedValue} />
      <div className="space-y-1">
        <Label htmlFor={id}>{label}</Label>
        {description ? <p className="text-xs text-slate-500">{description}</p> : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {PRESET_COLOUR_OPTIONS.map((option) => {
          const selected = !isCustomSelected && selectedValue === option.value;

          return (
            <button
              className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs transition ${
                selected
                  ? "border-teal-400 bg-teal-50 text-teal-900"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
              key={option.value}
              onClick={() => {
                setIsCustomSelected(false);
                onChange(option.value);
              }}
              type="button"
            >
              <span
                className="inline-block size-3 rounded-full border border-slate-300"
                style={{ backgroundColor: option.swatch }}
              />
              {option.label}
            </button>
          );
        })}
        <button
          className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs transition ${
            isCustomSelected
              ? "border-amber-300 bg-amber-50 text-amber-900"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
          }`}
          onClick={() => {
            setIsCustomSelected(true);
            if (isPresetColour(selectedValue)) {
              onChange("");
            }
          }}
          type="button"
        >
          {CUSTOM_COLOUR_LABEL}
        </button>
      </div>
      {isCustomSelected ? (
        <Input
          id={id}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Enter colour reference, HEX, RAL, Pantone, or notes"
          required={required}
          value={selectedValue}
        />
      ) : null}
    </div>
  );
}

export function HullOverrideInput({
  onChange,
  value,
}: {
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <div className="space-y-3">
      <input name="hullColour" type="hidden" value={value} />
      <div className="space-y-1">
        <Label>Hull finish override</Label>
        <p className="text-xs text-slate-500">
          Keep this as a simple override: no override, white hull, or clear hull.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {HULL_OVERRIDE_OPTIONS.map((option) => {
          const selected = value === option.value;

          return (
            <button
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${
                selected
                  ? "border-teal-400 bg-teal-50 text-teal-900"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
              }`}
              key={option.value}
              onClick={() => onChange(option.value)}
              type="button"
            >
              <span
                className="inline-block size-3 rounded-full border border-slate-300"
                style={{
                  backgroundColor:
                    option.swatch === "transparent" ? "#f8fafc" : option.swatch,
                }}
              />
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
