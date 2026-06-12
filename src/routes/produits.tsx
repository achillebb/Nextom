import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import { ESSENCES, PRICING, PRODUCTS, type Essence, type ProductCategory } from "@/lib/data";

export const Route = createFileRoute("/produits")({
  head: () => ({
    meta: [
      { title: "Produits — Mobilier bois massif | NEXTOM" },
      {
        name: "description",
        content:
          "Découvrez le catalogue NEXTOM : chaises, tables, bureaux, lits, armoires, cuisines et menuiseries en bois massif camerounais.",
      },
      { property: "og:title", content: "Produits — NEXTOM" },
      { property: "og:description", content: "Mobilier et menuiserie haut de gamme en essences nobles." },
    ],
  }),
  component: ProductsPage,
});

const CATEGORIES: ("Tous" | ProductCategory)[] = ["Tous", "Mobilier", "Couchage", "Menuiserie", "Cuisine"];

function ProductsPage() {
  useReveal();
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("Tous");
  const [essence, setEssence] = useState<Essence | "Toutes">("Toutes");

  const filtered = useMemo(
    () =>
      PRODUCTS.filter(
        (p) => (cat === "Tous" || p.category === cat) && (essence === "Toutes" || p.essence === essence),
      ),
    [cat, essence],
  );

  return (
    <>
      <section className="bg-secondary/40 pt-36 pb-16">
        <div className="container-px mx-auto max-w-[1440px]">
          <span className="eyebrow">Catalogue</span>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-tight sm:text-6xl">
            Nos produits en bois massif.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Sélection de pièces fabriquées dans notre atelier de Baitoa. Toutes nos
            créations sont disponibles sur mesure.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-[1440px] py-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  cat === c
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/70",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">Essence :</span>
            <select
              value={essence}
              onChange={(e) => setEssence(e.target.value as Essence | "Toutes")}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm font-medium"
            >
              <option value="Toutes">Toutes</option>
              {ESSENCES.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article key={p.id} className="reveal card-lift overflow-hidden rounded-xl bg-card shadow-soft">
              <div className="img-zoom aspect-[4/5] bg-muted">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover"
                  width={800}
                  height={1000}
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-accent/10 px-3 py-1 font-medium text-accent">{p.essence}</span>
                  <span className="text-muted-foreground">{p.category}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="font-display text-sm font-semibold text-primary">{p.priceLabel}</span>
                  <Button asChild variant="accent" size="sm">
                    <Link to="/contact">Devis</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-muted-foreground">
              Aucun produit ne correspond à vos filtres.
            </p>
          )}
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-secondary/50 py-24">
        <div className="container-px mx-auto max-w-[1440px]">
          <div className="reveal max-w-2xl">
            <span className="eyebrow">Tarifs indicatifs</span>
            <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              Une grille de prix transparente.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Les fourchettes ci-dessous correspondent à nos productions standard. Chaque
              projet sur mesure fait l'objet d'un devis dédié.
            </p>
          </div>
          <div className="reveal mt-12 overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
            <table className="w-full text-left">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="px-6 py-4 font-display text-sm font-semibold uppercase tracking-wider">Produit</th>
                  <th className="px-6 py-4 font-display text-sm font-semibold uppercase tracking-wider">Fourchette</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {PRICING.map((row) => (
                  <tr key={row.product} className="hover:bg-secondary/60">
                    <td className="px-6 py-4 font-medium">{row.product}</td>
                    <td className="px-6 py-4 text-primary">{row.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
