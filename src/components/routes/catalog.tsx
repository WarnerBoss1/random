import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/lib/products";

const search = z.object({
  c: z.enum(["chains", "pendants", "bracelets", "all"]).optional(),
});

export const Route = createFileRoute("/catalog")({
  validateSearch: search,
  component: Catalog,
  head: () => ({
    meta: [
      { title: "Catalog — Danoon" },
      { name: "description", content: "Shop the full Danoon collection: chains, pendants, and bracelets in 925 sterling silver." },
    ],
  }),
});

const tabs = [
  { key: "all", label: "Everything" },
  { key: "chains", label: "Chains" },
  { key: "pendants", label: "Pendants" },
  { key: "bracelets", label: "Bracelets" },
] as const;

function Catalog() {
  const { c = "all" } = Route.useSearch();
  const filtered = c === "all" ? products : products.filter((p) => p.category === c);

  return (
    <div className="min-h-screen bg-ink text-foreground">
      <Nav />

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 md:py-28">
          <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-6">Complete Collection</div>
          <h1 className="font-serif text-6xl md:text-8xl leading-none">
            The <em className="font-display gold-gradient-text">Catalog</em>
          </h1>
          <p className="mt-6 max-w-xl text-foreground/70">
            {products.length} handcrafted pieces. Each in solid 925 sterling silver,
            finished in gold or rhodium.
          </p>

          <div className="mt-12 flex flex-wrap gap-2">
            {tabs.map((t) => {
              const active = c === t.key;
              return (
                <Link
                  key={t.key}
                  to="/catalog"
                  search={{ c: t.key === "all" ? undefined : (t.key as never) }}
                  className={`px-5 py-3 text-[11px] tracking-[0.3em] uppercase border transition-colors ${
                    active
                      ? "bg-gold text-ink border-gold"
                      : "border-hairline text-foreground/70 hover:border-gold hover:text-gold"
                  }`}
                >
                  {t.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-14">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}