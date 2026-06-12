import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Hammer,
  Home,
  MessageCircle,
  Palette,
  Settings,
  TreePine,
  Truck,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — NEXTOM" },
      {
        name: "description",
        content:
          "Fabrication sur mesure, vente de bois, construction, architecture intérieure, livraison, installation, maintenance et conseil par NEXTOM.",
      },
      { property: "og:title", content: "Services — NEXTOM" },
      {
        property: "og:description",
        content: "Un accompagnement complet, de la conception à la livraison.",
      },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    Icon: Hammer,
    title: "Fabrication sur mesure",
    desc: "Conception et réalisation de mobilier personnalisé selon vos besoins et envies. Chaque pièce est unique.",
    features: ["Design personnalisé", "Choix de l'essence", "Finitions premium"],
  },
  {
    Icon: TreePine,
    title: "Vente de bois",
    desc: "Approvisionnement en bois nobles camerounais de première qualité pour vos projets de construction ou d'ébénisterie.",
    features: ["Bois certifiés", "Essences variées", "Livraison possible"],
  },
  {
    Icon: Home,
    title: "Construction bois",
    desc: "Conception et construction de maisons, chalets et structures en bois massif, alliant confort et durabilité.",
    features: ["Plans architecturaux", "Construction clé en main", "Garantie structurelle"],
  },
  {
    Icon: Palette,
    title: "Architecture intérieure",
    desc: "Aménagement et décoration d'espaces intérieurs avec du mobilier en bois noble sur mesure.",
    features: ["Conseil déco", "Aménagement complet", "Harmonie des espaces"],
  },
  {
    Icon: Truck,
    title: "Livraison",
    desc: "Service de livraison sécurisé sur tout le territoire camerounais et à l'international.",
    features: ["Emballage sécurisé", "Suivi en temps réel", "Assurance transport"],
  },
  {
    Icon: Settings,
    title: "Installation",
    desc: "Montage et installation professionnelle de votre mobilier par nos équipes qualifiées.",
    features: ["Équipe experte", "Installation soignée", "Nettoyage inclus"],
  },
  {
    Icon: Wrench,
    title: "Maintenance",
    desc: "Service après-vente et entretien de vos meubles pour garantir leur longévité et beauté.",
    features: ["Entretien régulier", "Réparations", "Restauration"],
  },
  {
    Icon: MessageCircle,
    title: "Conseil",
    desc: "Accompagnement personnalisé dans le choix des essences, designs et solutions adaptées à votre projet.",
    features: ["Expertise bois", "Recommandations", "Suivi projet"],
  },
];

const PROCESS = [
  { step: "01", title: "Consultation", desc: "Écoute de vos besoins et envies" },
  { step: "02", title: "Conception", desc: "Design et choix des matériaux" },
  { step: "03", title: "Fabrication", desc: "Réalisation artisanale en atelier" },
  { step: "04", title: "Livraison", desc: "Installation chez vous" },
];

function ServicesPage() {
  useReveal();
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient pt-36 pb-20 text-white">
        <div className="container-px mx-auto max-w-[1440px] text-center">
          <span className="eyebrow text-white/80">Nos prestations</span>
          <h1 className="reveal mt-4 font-display text-5xl font-bold leading-tight sm:text-6xl">
            Nos Services
          </h1>
          <p className="reveal mx-auto mt-6 max-w-2xl text-lg text-white/85">
            Un accompagnement complet, de la conception à la livraison, pour donner vie à vos
            projets en bois noble.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container-px mx-auto max-w-[1440px] py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(({ Icon, title, desc, features }) => (
            <article
              key={title}
              className="reveal card-lift group flex flex-col rounded-2xl border border-border bg-card p-7"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <ul className="mt-5 space-y-2 border-t border-border pt-5">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                    <Check className="h-4 w-4 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-secondary/40 py-24">
        <div className="container-px mx-auto max-w-[1440px]">
          <div className="reveal mx-auto max-w-2xl text-center">
            <span className="eyebrow">Méthode</span>
            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Notre processus</h2>
            <p className="mt-4 text-muted-foreground">
              Un accompagnement étape par étape pour un résultat parfait.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((item, i) => (
              <div key={item.step} className="reveal relative text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary font-display text-2xl font-bold text-primary-foreground shadow-elevated">
                  {item.step}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                {i < PROCESS.length - 1 && (
                  <ArrowRight className="absolute right-[-18px] top-7 hidden h-6 w-6 text-primary/40 lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px mx-auto max-w-[1440px] py-24">
        <div className="reveal rounded-3xl bg-primary p-12 text-center text-primary-foreground sm:p-16">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Un projet en tête ?</h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/85">
            Contactez-nous pour discuter de votre projet et obtenir un devis gratuit.
          </p>
          <div className="mt-8">
            <Button asChild variant="accent" size="xl">
              <Link to="/contact">Nous contacter</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
