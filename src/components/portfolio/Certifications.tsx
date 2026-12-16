import { profile } from "@/data/profile";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <header>
          <p className="label-mono flex items-center gap-3">
            <span className="text-primary">06</span>
            <span className="h-px w-8 bg-rule" aria-hidden="true" />
            Formação
          </p>
          <h2 className="mt-5 text-4xl sm:text-5xl font-semibold leading-[1.02]">
            Formação, certificação e prêmios.
          </h2>
        </header>
        <ul className="border-t border-rule">
          {profile.credentials.map((c) => (
            <li
              key={c.title}
              className="flex flex-col gap-1 border-b border-rule py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="font-display text-xl font-medium">{c.title}</span>
              <span className="font-mono text-sm text-muted-foreground sm:text-right">
                {c.caption}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
