import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Hammer, Leaf, Ruler, Shield, Sparkles, Truck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import heroImg from "@/assets/hero-atelier.jpg";
import woodTex from "@/assets/wood-texture.jpg";
import { ESSENCES, PRODUCTS, REALISATIONS, TESTIMONIALS } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NEXTOM — L'excellence du bois massif camerounais" },
      {
        name: "description",
        content:
          "Mobilier haut de gamme, immobilier et aménagements sur mesure en essences nobles du Cameroun. Iroko, Sapelli, Movingui, Bubinga.",
      },
      { property: "og:title", content: "NEXTOM — L'excellence du bois massif camerounais" },
      {
        property: "og:description",
        content: "L'artisan camerounais du bois massif. Mobilier, construction et aménagement sur mesure.",
      },
    ],
  }),
  component: HomePage,
});

const STATS = [
  { value: "15+", label: "Années d'expertise" },
  { value: "500+", label: "Projets livrés" },
  { value: "6", label: "Essences nobles" },
  { value: "100%", label: "Fait au Cameroun" },
];

const WHY = [
  { Icon: Leaf, title: "Bois certifiés", text: "Essences locales tracées et exploitées durablement." },
  { Icon: Hammer, title: "Fabrication locale", text: "Atelier intégré à Baitoa, savoir-faire camerounais." },
  { Icon: Users, title: "Artisans qualifiés", text: "Une équipe de menuisiers et ébénistes expérimentés." },
  { Icon: Shield, title: "Garantie qualité", text: "Chaque pièce contrôlée et garantie 5 ans." },
  { Icon: Ruler, title: "100% sur mesure", text: "De la conception à la pose, à vos dimensions exactes." },
  { Icon: Truck, title: "Livraison soignée", text: "Logistique nationale et internationale sécurisée." },
  { Icon: Award, title: "Service après-vente", text: "Entretien, retouches et conseils tout au long de la vie." },
  { Icon: Sparkles, title: "Prix compétitifs", text: "Le meilleur rapport finition / prix du marché local." },
];

function HomePage() {
  useReveal();
  const featured = PRODUCTS.slice(0, 3);
  const realisations = REALISATIONS.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[92vh] overflow-hidden bg-hero-gradient text-white">
        <img
          src={heroImg}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/70 via-primary/40 to-background/95" />

        <div className="container-px mx-auto flex min-h-[92vh] max-w-[1440px] flex-col justify-end pb-20 pt-40">
          <span className="eyebrow text-white/80">NEXTOM · Yaoundé · Baitoa</span>
          <h1 className="mt-6 max-w-4xl text-balance font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            L'excellence du bois massif <span className="text-accent">camerounais</span>.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            Mobilier haut de gamme, immobilier en bois et aménagements sur mesure réalisés
            à partir des essences nobles d'Afrique : Iroko, Sapelli, Movingui, Bubinga.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild variant="hero" size="xl">
              <Link to="/produits">
                Découvrir nos produits <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <Link to="/contact">Demander un devis</Link>
            </Button>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/15 pt-10 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-3xl font-bold text-white sm:text-4xl">{s.value}</dt>
                <dd className="mt-1 text-sm text-white/70">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ESSENCES BAND */}
      <section className="relative overflow-hidden border-y border-border bg-secondary/50 py-14">
        <div className="container-px mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6">
          <span className="eyebrow text-foreground/60">Essences travaillées</span>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-3 font-display text-lg font-medium text-foreground/80">
            {ESSENCES.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* INTRO */}
      <section className="container-px mx-auto max-w-[1440px] py-24 lg:py-32">
        <div className="grid items-start gap-16 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <span className="eyebrow">À propos</span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              Le savoir-faire de l'ébénisterie africaine, élevé au rang d'art.
            </h2>
          </div>
          <div className="reveal lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-muted-foreground">
              NEXTOM est une maison camerounaise spécialisée dans le mobilier haut de gamme
              et la construction en bois massif. Depuis Yaoundé et notre atelier de Baitoa,
              nous transformons les plus belles essences locales en pièces uniques pour
              particuliers, hôtels, restaurants et bureaux.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Chaque projet est une rencontre entre la noblesse du matériau, la précision
              du geste et l'exigence du design contemporain.
            </p>
            <Button asChild variant="default" size="lg" className="mt-8">
              <Link to="/a-propos">
                Notre histoire <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="container-px mx-auto max-w-[1440px]">
          <div className="reveal flex items-end justify-between gap-8">
            <div>
              <span className="eyebrow">Sélection</span>
              <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
                Pièces signature
              </h2>
            </div>
            <Link
              to="/produits"
              className="hidden font-display text-sm font-semibold uppercase tracking-widest text-primary sm:inline-flex sm:items-center sm:gap-2 underline-grow"
            >
              Voir tout <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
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
                    <span className="rounded-full bg-accent/10 px-3 py-1 font-medium text-accent">
                      {p.essence}
                    </span>
                    <span className="text-muted-foreground">{p.category}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold">{p.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="font-display text-sm font-semibold text-primary">
                      {p.priceLabel}
                    </span>
                    <Link
                      to="/contact"
                      className="text-xs font-semibold uppercase tracking-widest text-accent underline-grow"
                    >
                      Devis
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY NEXTOM */}
      <section
        className="relative overflow-hidden py-24 lg:py-32"
        style={{
          backgroundImage: `linear-gradient(180deg, oklch(0.18 0.05 248 / 0.94), oklch(0.18 0.05 248 / 0.97)), url(${woodTex})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container-px mx-auto max-w-[1440px] text-primary-foreground">
          <div className="reveal max-w-3xl">
            <span className="eyebrow text-accent">Pourquoi NEXTOM</span>
            <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              Huit raisons de nous confier votre projet.
            </h2>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(({ Icon, title, text }) => (
              <div key={title} className="reveal">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REALISATIONS */}
      <section className="container-px mx-auto max-w-[1440px] py-24 lg:py-32">
        <div className="reveal flex items-end justify-between gap-8">
          <div>
            <span className="eyebrow">Réalisations</span>
            <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              Une signature reconnue.
            </h2>
          </div>
          <Link
            to="/realisations"
            className="hidden font-display text-sm font-semibold uppercase tracking-widest text-primary sm:inline-flex sm:items-center sm:gap-2 underline-grow"
          >
            Tout voir <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {realisations.map((r, i) => (
            <Link
              key={r.id}
              to="/realisations"
              className={`reveal img-zoom relative block overflow-hidden rounded-xl shadow-soft ${
                i === 0 ? "lg:col-span-2 lg:row-span-2 aspect-square" : "aspect-[4/5]"
              }`}
            >
              <img
                src={r.image}
                alt={r.title}
                className="h-full w-full object-cover"
                width={1280}
                height={896}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="eyebrow text-accent">{r.category}</span>
                <h3 className="mt-2 font-display text-xl font-semibold">{r.title}</h3>
                <p className="text-sm text-white/75">{r.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-primary py-24 text-primary-foreground lg:py-32">
        <div className="container-px mx-auto max-w-[1440px]">
          <div className="reveal max-w-2xl">
            <span className="eyebrow text-accent">Témoignages</span>
            <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              Ils nous ont fait confiance.
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {TESTIMONIALS.slice(0, 2).map((t) => (
              <figure
                key={t.name}
                className="reveal rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
              >
                <blockquote className="font-display text-xl leading-relaxed text-white">
                  « {t.quote} »
                </blockquote>
                <figcaption className="mt-6 border-t border-white/15 pt-5">
                  <div className="font-display font-semibold">{t.name}</div>
                  <div className="text-sm text-white/65">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px mx-auto max-w-[1440px] py-24 lg:py-32">
        <div className="reveal rounded-3xl bg-accent-gradient p-12 text-center text-white sm:p-16 lg:p-24">
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold sm:text-5xl">
            Un projet de mobilier ou de construction bois ?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
            Nos équipes vous conseillent, dessinent et fabriquent à vos mesures.
            Devis sous 48 heures.
          </p>
          <Button asChild variant="hero" size="xl" className="mt-10">
            <Link to="/contact">
              Démarrer mon projet <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
