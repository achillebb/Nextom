import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  Eye,
  Heart,
  Leaf,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/use-reveal";
import { ESSENCES } from "@/lib/data";
import hero from "@/assets/hero-atelier.jpg";
import wood from "@/assets/wood-texture.jpg";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — NEXTOM" },
      {
        name: "description",
        content:
          "L'histoire, la vision et les valeurs de NEXTOM, maison camerounaise du bois massif basée à Yaoundé et Baitoa.",
      },
      { property: "og:title", content: "À propos — NEXTOM" },
      { property: "og:description", content: "Histoire, équipe et valeurs de NEXTOM." },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { Icon: Award, title: "Excellence", desc: "Nous visons la perfection dans chaque détail." },
  { Icon: Heart, title: "Authenticité", desc: "Fidèles à nos racines et traditions artisanales." },
  { Icon: Sparkles, title: "Innovation", desc: "Allier tradition et techniques modernes." },
  { Icon: Leaf, title: "Durabilité", desc: "Respect de l'environnement et gestion responsable." },
  { Icon: Users, title: "Satisfaction client", desc: "Votre bonheur est notre priorité absolue." },
  { Icon: Target, title: "Qualité", desc: "Des matériaux nobles et un savoir-faire unique." },
];

function AboutPage() {
  useReveal();
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-hero-gradient pt-40 pb-24 text-white">
        <img
          src={hero}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
        />
        <div className="container-px mx-auto max-w-[1440px]">
          <span className="eyebrow text-white/80">À propos de NEXTOM</span>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Une maison camerounaise, une exigence internationale.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">
            Découvrez l'histoire, les valeurs et la passion qui animent notre équipe
            depuis plus de 15 ans, entre Yaoundé et notre atelier de Baitoa.
          </p>
        </div>
      </section>

      {/* History */}
      <section className="container-px mx-auto max-w-[1440px] py-24 lg:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="reveal">
            <span className="eyebrow">Notre histoire</span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Du tronc d'arbre à la pièce d'exception.
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Fondée au cœur du Cameroun, NEXTOM est née de la passion pour le bois
                noble africain et de la volonté de valoriser les essences locales à
                travers un artisanat d'excellence.
              </p>
              <p>
                Depuis nos débuts, nous transformons les plus belles essences
                camerounaises — <strong className="text-foreground">Iroko, Sapelli, Bubinga, Movingui</strong> — en
                pièces de mobilier et constructions qui allient beauté, durabilité et
                fonctionnalité.
              </p>
              <p>
                Aujourd'hui, avec plus de <strong className="text-foreground">50 artisans qualifiés</strong> et
                des centaines de projets réalisés, nous sommes fiers d'être un acteur
                majeur du mobilier haut de gamme en Afrique centrale.
              </p>
            </div>
          </div>
          <div className="reveal relative">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-accent/10 blur-2xl" />
            <div className="overflow-hidden rounded-2xl shadow-elevated">
              <img
                src={hero}
                alt="Atelier NEXTOM — artisans au travail"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-primary p-6 text-primary-foreground shadow-elevated sm:block">
              <div className="font-display text-4xl font-bold">15+</div>
              <div className="text-sm text-white/80">années d'expertise</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="container-px mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-2">
          <div className="reveal rounded-2xl bg-primary p-10 text-primary-foreground sm:p-14">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-accent">
              <Target className="h-6 w-6" />
            </div>
            <span className="eyebrow mt-6 block text-accent">Mission</span>
            <h3 className="mt-3 font-display text-3xl font-bold leading-tight">
              Notre Mission
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-white/85">
              Valoriser durablement les essences locales camerounaises en créant des
              produits haut de gamme qui allient artisanat traditionnel et innovation
              moderne, tout en contribuant au développement économique local.
            </p>
          </div>
          <div
            className="reveal rounded-2xl p-10 text-white sm:p-14"
            style={{
              backgroundImage: `linear-gradient(135deg, oklch(0.42 0.13 160 / 0.92), oklch(0.32 0.10 158 / 0.95)), url(${wood})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Eye className="h-6 w-6" />
            </div>
            <span className="eyebrow mt-6 block text-white">Vision</span>
            <h3 className="mt-3 font-display text-3xl font-bold leading-tight">
              Notre Vision
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-white/90">
              Devenir la référence africaine du mobilier et de la construction en bois
              massif, reconnue internationalement pour la qualité de ses créations et
              son engagement envers le développement durable.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-px mx-auto max-w-[1440px] py-24 lg:py-32">
        <div className="reveal max-w-2xl">
          <span className="eyebrow">Nos valeurs</span>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
            Les principes qui guident chacune de nos actions et créations.
          </h2>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="reveal group rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-elevated"
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Essences */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="container-px mx-auto max-w-[1440px]">
          <div className="reveal max-w-2xl">
            <span className="eyebrow">Essences</span>
            <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
              Nos essences de bois
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Nous travaillons exclusivement avec les plus nobles essences
              camerounaises, sélectionnées pour leur beauté et leur durabilité.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {ESSENCES.map((essence) => (
              <div
                key={essence}
                className="reveal group relative overflow-hidden rounded-2xl shadow-soft"
                style={{
                  backgroundImage: `url(${wood})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent transition-opacity group-hover:from-accent/90 group-hover:via-accent/40" />
                <div className="relative flex aspect-square items-end p-5">
                  <span className="font-display text-xl font-semibold text-white">
                    {essence}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-14">
            <Button asChild size="lg">
              <Link to="/contact">Travailler avec nous</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
