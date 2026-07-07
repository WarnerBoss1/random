import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Danoon" },
      { name: "description", content: "Reach the Danoon atelier for custom pieces, sizing, and after-care." },
    ],
  }),
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-screen bg-ink text-foreground">
      <Nav />
      <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 md:py-32 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-6">Speak with the atelier</div>
          <h1 className="font-serif text-6xl md:text-7xl leading-none">
            Say <em className="font-display gold-gradient-text">hello.</em>
          </h1>
          <p className="mt-8 text-lg text-foreground/80 leading-relaxed">
            Whether it's a custom commission, a sizing question, or a piece you want
            us to hunt down — we read every message.
          </p>
          <div className="mt-12 space-y-6">
            {[
              ["Email", "hello@danoon.store"],
              ["Instagram", "@danoon"],
              ["Response", "Within 24 hours, Mon–Sat"],
              ["Atelier", "By appointment only"],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="text-[11px] tracking-[0.3em] uppercase text-gold">{k}</div>
                <div className="mt-1 text-lg font-serif">{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="bg-onyx border border-hairline p-10 md:p-14"
          >
            {sent ? (
              <div className="py-20 text-center">
                <div className="font-display text-5xl gold-gradient-text">Merci.</div>
                <p className="mt-4 text-foreground/70">Your message is with the atelier.</p>
              </div>
            ) : (
              <div className="space-y-8">
                {[
                  { label: "Name", type: "text", name: "name" },
                  { label: "Email", type: "email", name: "email" },
                  { label: "Piece of interest (optional)", type: "text", name: "piece" },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block text-[11px] tracking-[0.3em] uppercase text-gold mb-2">
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      name={f.name}
                      required={f.name !== "piece"}
                      className="w-full bg-transparent border-b border-hairline focus:border-gold outline-none py-3 text-lg font-serif transition-colors"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-[11px] tracking-[0.3em] uppercase text-gold mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    className="w-full bg-transparent border-b border-hairline focus:border-gold outline-none py-3 text-lg font-serif resize-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-5 bg-gold text-ink text-xs tracking-[0.4em] uppercase font-medium hover:bg-gold-soft transition-colors"
                >
                  Send Message →
                </button>
              </div>
            )}
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}