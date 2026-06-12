import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/nextom-logo.png.asset.json";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-px mx-auto max-w-[1440px] py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo.url}
                alt=""
                className="h-12 w-12 object-contain"
                width={48}
                height={48}
                loading="lazy"
              />
              <span className="font-display text-xl font-bold">NEXTOM</span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
              L'excellence du bois massif camerounais. Mobilier, immobilier et
              aménagements sur mesure.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/20 transition-colors hover:bg-accent hover:border-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ["/", "Accueil"],
                ["/a-propos", "À propos"],
                ["/produits", "Produits"],
                ["/services", "Services"],
                ["/realisations", "Réalisations"],
                ["/contact", "Contact"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-primary-foreground/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  Siège : Yaoundé, Cameroun
                  <br />
                  Production : Baitoa
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href="tel:+237000000000" className="hover:text-accent">
                  +237 6 XX XX XX XX
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href="mailto:contact@nextom.cm" className="hover:text-accent">
                  contact@nextom.cm
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground/60">
              Légal
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-accent">Mentions légales</a></li>
              <li><a href="#" className="hover:text-accent">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-accent">Conditions générales</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NEXTOM. Tous droits réservés.</p>
          <p>Bois massif certifié · Fabriqué au Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
