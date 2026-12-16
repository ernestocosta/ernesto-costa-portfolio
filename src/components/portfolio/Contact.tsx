import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function Contact() {
  const { email, github, linkedin, whatsapp } = profile.social;
  const links = [
    { label: "LinkedIn", value: "ernestobritocosta", href: linkedin },
    { label: "GitHub", value: profile.social.githubUsername, href: github },
    {
      label: "WhatsApp",
      value: whatsapp,
      href: `https://wa.me/${whatsapp.replace(/\D/g, "")}`,
    },
    { label: "Currículo", value: "PDF", href: "/cv/Ernesto-Costa-Full-Stack-Developer-CV.pdf" },
  ];

  return (
    <section id="contact" className="ink flex min-h-[80svh] flex-col justify-center py-24 sm:py-32">
      <div className="wrap">
        <p className="label-mono flex items-center gap-3">
          <span className="text-primary">07</span>
          <span className="h-px w-8 bg-rule" aria-hidden="true" />
          Contato
        </p>
        <h2 className="mt-6 max-w-5xl text-[clamp(2.6rem,6.6vw,6rem)] font-bold leading-[0.98] tracking-[-0.035em]">
          {profile.contact.title}
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">{profile.contact.subtitle}</p>

        <a
          href={`mailto:${email}`}
          className="group mt-12 inline-flex max-w-full items-center gap-3 font-display text-[clamp(1.35rem,3.6vw,2.75rem)] font-semibold text-primary"
        >
          <span className="link-draw truncate">{email}</span>
          <ArrowUpRight
            className="h-[1em] w-[1em] shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>

        <ul className="mt-14 grid grid-cols-1 border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.label} className="border-b border-rule lg:border-b-0">
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex min-h-11 items-center justify-between gap-3 py-5 pr-4"
              >
                <span className="min-w-0">
                  <span className="label-mono block">{l.label}</span>
                  <span className="mt-1 block truncate text-lg">{l.value}</span>
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
