import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useReveal } from "@/hooks/use-reveal";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — NEXTOM" },
      {
        name: "description",
        content:
          "Contactez NEXTOM à Yaoundé ou Baitoa. Devis sous 48 heures pour vos projets de mobilier et de construction bois massif.",
      },
      { property: "og:title", content: "Contact — NEXTOM" },
      { property: "og:description", content: "Demandez votre devis personnalisé." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  phone: z.string().trim().min(6, "Téléphone invalide").max(30),
  subject: z.string().trim().min(2, "Sujet requis").max(150),
  message: z.string().trim().min(10, "Message trop court").max(2000),
});

function ContactPage() {
  useReveal();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) {
        if (issue.path[0]) errs[String(issue.path[0])] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setSending(true);
    // Simulated submit. Hook into a server function or email service when needed.
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    toast.success("Message envoyé. Notre équipe vous répond sous 48h.");
    e.currentTarget.reset();
  };

  return (
    <>
      <section className="bg-secondary/40 pt-36 pb-16">
        <div className="container-px mx-auto max-w-[1440px]">
          <span className="eyebrow">Contact</span>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-tight sm:text-6xl">
            Parlons de votre projet.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Décrivez-nous votre besoin. Nous revenons vers vous sous 48 heures avec un
            premier conseil et un devis indicatif.
          </p>
        </div>
      </section>

      <section className="container-px mx-auto max-w-[1440px] py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <form
            onSubmit={onSubmit}
            noValidate
            className="reveal rounded-2xl border border-border bg-card p-8 shadow-soft lg:col-span-7 sm:p-10"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Nom complet" name="name" error={errors.name} required />
              <Field label="Email" name="email" type="email" error={errors.email} required />
              <Field label="Téléphone" name="phone" type="tel" error={errors.phone} required />
              <Field label="Sujet" name="subject" error={errors.subject} required />
            </div>
            <div className="mt-6 grid gap-2">
              <Label htmlFor="message" className="font-display text-sm">
                Message <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Décrivez votre projet, dimensions, essence souhaitée…"
                aria-invalid={!!errors.message}
              />
              {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
            </div>
            <Button type="submit" variant="default" size="lg" disabled={sending} className="mt-8">
              {sending ? "Envoi…" : (<>Envoyer <Send /></>)}
            </Button>
          </form>

          {/* Info */}
          <aside className="lg:col-span-5">
            <div className="reveal rounded-2xl bg-primary p-8 text-primary-foreground sm:p-10">
              <h2 className="font-display text-2xl font-semibold">Nous trouver</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <InfoItem Icon={MapPin} title="Siège administratif">
                  Yaoundé, Cameroun
                </InfoItem>
                <InfoItem Icon={MapPin} title="Direction & atelier">
                  Baitoa
                </InfoItem>
                <InfoItem Icon={Phone} title="Téléphone">
                  <a href="tel:+237000000000" className="hover:text-accent">
                    +237 6 XX XX XX XX
                  </a>
                </InfoItem>
                <InfoItem Icon={MessageCircle} title="WhatsApp">
                  <a
                    href="https://wa.me/237600000000"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-accent"
                  >
                    +237 6 XX XX XX XX
                  </a>
                </InfoItem>
                <InfoItem Icon={Mail} title="Email">
                  <a href="mailto:contact@nextom.cm" className="hover:text-accent">
                    contact@nextom.cm
                  </a>
                </InfoItem>
              </ul>
            </div>

            <div className="reveal mt-8 overflow-hidden rounded-2xl border border-border shadow-soft">
              <iframe
                title="Carte NEXTOM Yaoundé"
                src="https://www.google.com/maps?q=Yaound%C3%A9%2C+Cameroun&output=embed"
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name} className="font-display text-sm">
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      <Input id={name} name={name} type={type} aria-invalid={!!error} />
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function InfoItem({
  Icon,
  title,
  children,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <div className="font-display text-xs font-semibold uppercase tracking-widest text-primary-foreground/70">
          {title}
        </div>
        <div className="mt-1 text-primary-foreground">{children}</div>
      </div>
    </li>
  );
}
