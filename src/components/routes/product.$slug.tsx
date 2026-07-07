import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { findBySlug, formatPrice, products } from "@/lib/products";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = findBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Danoon` },
          { name: "description", content: loaderData.product.description ?? loaderData.product.name },
          { property: "og:title", content: `${loaderData.product.name} — Danoon` },
          { property: "og:image", content: loaderData.product.images[0] },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen bg-ink text-foreground flex flex-col">
      <Nav />
      <div className="flex-1 flex items-center justify-center px-6 text-center">
        <div>
          <div className="font-display text-7xl gold-gradient-text mb-4">404</div>
          <p className="text-muted-foreground mb-8">This piece could not be found.</p>
          <Link to="/catalog" className="text-gold underline underline-offset-4">Back to catalog</Link>
        </div>
      </div>
      <Footer />
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="min-h-screen bg-ink text-foreground flex flex-col">
      <Nav />
      <div className="flex-1 flex items-center justify-center px-6 text-center">
        <div>
          <p className="text-muted-foreground mb-6">{error.message}</p>
          <button onClick={reset} className="text-gold underline underline-offset-4">Try again</button>
        </div>
      </div>
      <Footer />
    </div>
  ),
  component: Product,
});

function Product() {
  const { product } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-ink text-foreground">
      <Nav />

      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-6 text-[11px] tracking-[0.3em] uppercase text-muted-foreground">
        <Link to="/" className="hover:text-gold">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/catalog" className="hover:text-gold">Catalog</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground/70">{product.category}</span>
      </div>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-10 pb-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <div className="relative aspect-square bg-onyx border border-hairline overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-smoke via-onyx to-ink" />
            <img
              src={product.images[active]}
              alt={product.name}
              className="relative z-10 w-full h-full object-contain p-10"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.images.map((src: string, i: number) => (
                <button
                  key={src}
                  onClick={() => setActive(i)}
                  className={`aspect-square bg-onyx border overflow-hidden transition ${
                    i === active ? "border-gold" : "border-hairline hover:border-foreground/40"
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-contain p-3" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 lg:pl-8 lg:sticky lg:top-32 self-start">
          <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-4">
            {product.category}
          </div>
          <h1 className="font-serif text-4xl md:text-5xl leading-tight">
            {product.name}
          </h1>
          <div className="mt-6 flex items-baseline gap-4">
            <div className="font-serif text-3xl text-gold">{formatPrice(product.price)}</div>
            <div className="text-xs text-muted-foreground tracking-widest uppercase">Free shipping over $250</div>
          </div>

          <p className="mt-8 text-foreground/80 leading-relaxed">
            {product.description ??
              "A handmade piece from the Danoon atelier — 925 sterling silver, finished to catch every angle of light."}
          </p>

          <div className="mt-10 space-y-3">
            <a
              href={product.shopifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-btn block w-full py-5 text-center text-xs tracking-[0.4em] uppercase font-medium"
            >
              Add to Bag · Checkout Securely →
            </a>
            <a
              href={product.shopifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-5 text-center border border-hairline text-xs tracking-[0.4em] uppercase hover:border-gold hover:text-gold transition-colors"
            >
              Buy Now on danoon.store
            </a>
            <p className="text-[10px] text-muted-foreground text-center tracking-[0.25em] uppercase pt-2">
              Secure checkout · Powered by Shopify
            </p>
          </div>

          <div className="mt-12 border-t border-hairline pt-8 space-y-4 text-sm">
            {[
              ["Material", "925 Sterling Silver"],
              ["Finish", product.name.toLowerCase().includes("gold") ? "22k Gold Plated" : "Rhodium Plated"],
              ["Stones", "Hand-set cubic zirconia"],
              ["Origin", "Handmade in the Danoon atelier"],
              ["Includes", "Certificate of authenticity & jewelry box"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-hairline/50 pb-3">
                <span className="text-[11px] tracking-[0.3em] uppercase text-muted-foreground">{k}</span>
                <span className="text-foreground/90 text-right max-w-[60%]">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 border-t border-hairline">
          <div className="text-[11px] tracking-[0.4em] uppercase text-gold mb-4">You may also love</div>
          <h2 className="font-serif text-4xl md:text-5xl mb-12">More from the <em className="font-display gold-gradient-text">{product.category}</em></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-14">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}