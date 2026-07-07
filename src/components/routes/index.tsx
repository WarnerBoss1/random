import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { byCategory, heroImage, storyImage, editorialImage } from "@/lib/products";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const chains = byCategory("chains").slice(0, 4);
  const pendants = byCategory("pendants").slice(0, 4);
  const bracelets = byCategory("bracelets");

  return (
    <div className="min-h-screen bg-ink text-foreground">
      <Nav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="" className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink" />
        </div>
        {/* Floating gold orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[15%] left-[8%] w-[520px] h-[520px] rounded-full bg-gold/10 blur-[120px] animate-pulse-glow" />
          <div className="absolute bottom-[10%] right-[5%] w-[420px] h-[420px] rounded-full bg-gold/8 blur-[140px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
          <div className="absolute top-[40%] right-[20%] w-[280px] h-[280px] rounded-full bg-platinum/10 blur-[100px] animate-float-slow" />
        </div>
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.95 0.09 88) 1px, transparent 1px), linear-gradient(90deg, oklch(0.95 0.09 88) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10 min-h-[92vh] flex flex-col justify-end pb-24">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.4em] uppercase text-gold mb-8 animate-rise">
            <span className="h-px w-10 bg-gold" />
            <span>Winter Collection · MMXXVI</span>
          </div>
          <h1 className="font-serif text-[14vw] md:text-[9vw] leading-[0.9] tracking-tight max-w-6xl animate-rise" style={{ animationDelay: "0.1s" }}>
            From <em className="font-display gold-shimmer-text">pressure</em><br />
            to perfection.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-foreground/80 leading-relaxed animate-rise" style={{ animationDelay: "0.3s" }}>
            A family atelier working solid 925 sterling silver by hand — one stone,
            one link, one story at a time.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4 animate-rise" style={{ animationDelay: "0.5s" }}>
            <Link
              to="/catalog"
              className="gold-btn group inline-flex items-center gap-3 px-10 py-5 text-xs tracking-[0.3em] uppercase font-medium"
            >
              Shop the Collection
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-3 px-10 py-5 border border-hairline text-xs tracking-[0.3em] uppercase hover:border-gold hover:text-gold transition-colors"
            >
              Our Story
            </Link>
          </div>
          {/* Ticker stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl animate-rise" style={{ animationDelay: "0.7s" }}>
            {[
              ["19", "Pieces in stock"],
              ["925", "Sterling silver"],
              ["100%", "Hand-set stones"],
              ["24h", "Reply from atelier"],
            ].map(([n, l]) => (
              <div key={l} className="border-t border-hairline pt-4">
                <div className="font-display text-4xl gold-shimmer-text">{n}</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-hairline overflow-hidden bg-onyx py-6">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-16 pr-16 font-display text-4xl text-foreground/40">
              <span>925 Sterling Silver</span>
              <span className="text-gold">✦</span>
              <span>Hand-Set CZ</span>
              <span className="text-gold">✦</span>
              <span>Rhodium Finish</span>
              <span className="text-gold">✦</span>
              <span>Gold Plated</span>
              <span className="text-gold">✦</span>
              <span>Made by Family</span>
              <span className="text-gold">✦</span>
              <span>Since 2013</span>
              <span className="text-gold">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* CHAINS */}
      <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 md:py-32">
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-4">Chapter 01</div>
            <h2 className="font-serif text-6xl md:text-7xl leading-none">
              The <em className="font-display gold-gradient-text">Chains</em>
            </h2>
          </div>
          <Link to="/catalog" search={{ c: "chains" } as never} className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-foreground/70 hover:text-gold">
            View all chains →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-14">
          {chains.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* EDITORIAL SPLIT */}
      <section className="relative bg-onyx border-y border-hairline">
        <div className="mx-auto max-w-[1400px] grid md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto md:min-h-[640px]">
            <img src={editorialImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/30 to-transparent" />
          </div>
          <div className="p-10 md:p-20 flex flex-col justify-center">
            <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-6">The Craft</div>
            <h3 className="font-serif text-5xl md:text-6xl leading-tight mb-8">
              Every stone,<br /><em className="font-display gold-gradient-text">hand set.</em>
            </h3>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-lg">
              Our jewelers work in millimeters. A single Miami Cuban link can hold more
              than sixty individually seated cubic zirconia — placed, pressed, and
              polished until the light has nowhere to hide.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-8 max-w-md">
              <div>
                <div className="font-display text-4xl gold-gradient-text">925</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">Sterling</div>
              </div>
              <div>
                <div className="font-display text-4xl gold-gradient-text">100%</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">Handmade</div>
              </div>
              <div>
                <div className="font-display text-4xl gold-gradient-text">13yrs</div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">Since 2013</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PENDANTS */}
      <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 md:py-32">
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-4">Chapter 02</div>
            <h2 className="font-serif text-6xl md:text-7xl leading-none">
              The <em className="font-display gold-gradient-text">Pendants</em>
            </h2>
          </div>
          <Link to="/catalog" search={{ c: "pendants" } as never} className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-foreground/70 hover:text-gold">
            View all pendants →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-14">
          {pendants.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* BRACELETS */}
      <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 md:py-32 border-t border-hairline">
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-4">Chapter 03</div>
            <h2 className="font-serif text-6xl md:text-7xl leading-none">
              The <em className="font-display gold-gradient-text">Bracelets</em>
            </h2>
          </div>
          <Link to="/catalog" search={{ c: "bracelets" } as never} className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-foreground/70 hover:text-gold">
            View all bracelets →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-14">
          {bracelets.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={storyImage} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/60" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10 py-32 md:py-48 text-center">
          <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-6">Est. MMXIII</div>
          <h3 className="font-serif text-5xl md:text-7xl leading-tight">
            Jewelry is more than an accessory —<br />
            <em className="font-display gold-gradient-text">it is a legacy.</em>
          </h3>
          <p className="mt-10 text-lg text-foreground/80 leading-relaxed max-w-2xl mx-auto">
            Danoon is a family owned brand founded in 2013, built on love, craftsmanship,
            and tradition. Every piece is handmade with care, inspired by the creativity
            of our mother — whose artistry started it all.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-3 mt-12 px-8 py-4 border border-gold text-gold text-xs tracking-[0.3em] uppercase hover:bg-gold hover:text-ink transition-colors"
          >
            Read our story →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
