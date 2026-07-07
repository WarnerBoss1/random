import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { editorialImage, storyImage } from "@/lib/products";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "Our Story — Danoon" },
      { name: "description", content: "Danoon is a family jewelry atelier founded in 2013. Every piece is handmade with care, inspired by our mother's artistry." },
      { property: "og:title", content: "Our Story — Danoon" },
      { property: "og:image", content: storyImage },
    ],
  }),
});

function About() {
  return (
    <div className="min-h-screen bg-ink text-foreground">
      <Nav />

      <section className="relative min-h-[70vh] overflow-hidden flex items-end">
        <img src={storyImage} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10 py-24 w-full">
          <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-6">Est. MMXIII · A family atelier</div>
          <h1 className="font-serif text-6xl md:text-9xl leading-[0.9]">
            Our <em className="font-display gold-gradient-text">Story</em>
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 lg:px-10 py-24 md:py-32">
        <p className="font-serif text-3xl md:text-4xl leading-snug text-foreground/90">
          Danoon began at a kitchen table in 2013 — a mother sketching on the back of an envelope,
          teaching her children that the difference between jewelry and heirloom is <em className="font-display gold-gradient-text">care</em>.
        </p>
        <div className="mt-16 grid md:grid-cols-2 gap-16">
          <p className="text-lg text-foreground/80 leading-relaxed">
            Thirteen years later, that first workshop has grown — but everything is still handmade,
            still made in-house, and still designed by the same family. We don't chase trends. We
            build pieces that outlast them.
          </p>
          <p className="text-lg text-foreground/80 leading-relaxed">
            Every chain, pendant, and bracelet starts as raw 925 sterling silver. It is shaped,
            plated in 22k gold or rhodium, and set — by hand — with cubic zirconia stones. What
            leaves our atelier carries a certificate, a story, and a name.
          </p>
        </div>
      </section>

      <section className="border-y border-hairline bg-onyx">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 grid md:grid-cols-3 gap-12">
          {[
            ["01", "Design", "Sketched at the bench. Refined over weeks. Never rushed to release."],
            ["02", "Craft", "925 sterling silver, worked by hand and finished in gold or rhodium."],
            ["03", "Stone", "Every CZ is individually set — no glue, no shortcuts, no compromise."],
          ].map(([n, t, d]) => (
            <div key={n}>
              <div className="font-display text-6xl gold-gradient-text mb-4">{n}</div>
              <h3 className="font-serif text-2xl mb-3">{t}</h3>
              <p className="text-foreground/70 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative">
        <img src={editorialImage} alt="" className="w-full h-[70vh] object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <blockquote className="max-w-3xl">
            <p className="font-serif text-3xl md:text-5xl leading-snug italic">
              "Jewelry is more than an accessory — <span className="gold-gradient-text not-italic font-display">it is a story, and a legacy.</span>"
            </p>
            <div className="mt-6 text-[11px] tracking-[0.4em] uppercase text-gold">— The Danoon Family</div>
          </blockquote>
        </div>
      </section>

      <Footer />
    </div>
  );
}