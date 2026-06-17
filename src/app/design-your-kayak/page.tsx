import type { Metadata } from "next";

import { KayakDesigner } from "@/components/design/kayak-designer";

export const metadata: Metadata = {
  title: "Design Your Kayak — Stealth Kayaks NZ",
  description:
    "Configure the colours of your Stealth kayak — choose a model, design pattern, and colours, see a live preview, and send us your design for a quote.",
};

export default function DesignYourKayakPage() {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#ffffff_0%,_#eef4f8_100%)]">
      <header className="border-b border-slate-200 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="text-lg font-semibold uppercase tracking-[0.28em] text-slate-950">
            Stealth Kayaks
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-teal-700">
            Design Your Kayak
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 max-w-2xl">
          <h1 className="text-3xl font-semibold text-slate-950 sm:text-4xl">
            Design your kayak
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Pick your model and design pattern, choose your colours, and watch the
            preview update in real time. When you&rsquo;re happy, send it to us and
            we&rsquo;ll come back with a quote.
          </p>
        </div>

        <KayakDesigner />
      </main>

      <footer className="border-t border-slate-200 py-8">
        <div className="mx-auto max-w-6xl px-6 text-sm text-slate-500">
          Stealth Kayaks NZ Ltd · Designs are indicative — final colours are
          confirmed when we prepare your quote.
        </div>
      </footer>
    </div>
  );
}
