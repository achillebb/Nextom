import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
import { REALISATIONS, type RealisationCategory } from "@/lib/data";

export const Route = createFileRoute("/realisations")({
  head: () => ({
    meta: [
      { title: "Réalisations — NEXTOM" },
      {
        name: "description",
        content:
          "Galerie de projets NEXTOM : maisons en bois, hôtels, restaurants, bureaux et résidences au Cameroun.",
      },
      { property: "og:title", content: "Réalisations — NEXTOM" },
      { property: "og:description", content: "Nos projets de mobilier et de construction bois massif." },
    ],
  }),
  component: RealisationsPage,
});

const CATS: ("Toutes" | RealisationCategory)[] = [
  "Toutes",
  "Maisons",
  "Bureaux",
  "Hôtels",
  "Restaurants",
  "Résidences",
  "Extérieurs",
];

function RealisationsPage() {
  useReveal();
  const [cat, setCat] = useState<(typeof CATS)[number]>("Toutes");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items = useMemo(
    () => REALISATIONS.filter((r) => cat === "Toutes" || r.category === cat),
    [cat],
  );

  return (
    <>
      <section className="bg-secondary/40 pt-36 pb-16">
        <div className="container-px mx-auto max-w-[1440px]">
          <span className="eyebrow">Réalisations</span>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-tight sm:text-6xl">
            Plus de 500 projets livrés.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Une sélection représentative de notre travail à travers le Cameroun.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-[1440px] py-16">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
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

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <button
              type="button"
              key={r.id}
              onClick={() => setLightbox(r.image)}
              className="reveal img-zoom group relative aspect-[4/5] overflow-hidden rounded-xl shadow-soft text-left"
            >
              <img
                src={r.image}
                alt={r.title}
                className="h-full w-full object-cover"
                loading="lazy"
                width={1280}
                height={896}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-90 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="eyebrow text-accent">{r.category}</span>
                <h3 className="mt-2 font-display text-xl font-semibold">{r.title}</h3>
                <p className="text-sm text-white/75">{r.location}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Aperçu de la réalisation"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label="Fermer"
            onClick={() => setLightbox(null)}
            className="absolute right-6 top-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightbox}
            alt=""
            className="max-h-[88vh] w-auto max-w-[92vw] rounded-xl object-contain shadow-elevated"
          />
        </div>
      )}
    </>
  );
}
