import { SectionHeader, Counter } from "./shared";
import { profile } from "@/data/profile";
import avatar from "@/assets/ernesto-avatar.jpg";

export default function About() {
  const { kicker, title, bio, stats } = profile.about;

  return (
    <section id="about" className="bg-surface py-24 sm:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-xl">
              <img
                src={avatar}
                alt={profile.avatarAlt}
                loading="lazy"
                width={800}
                height={1000}
                className="aspect-[4/5] w-full object-cover grayscale-[35%] transition duration-700 hover:scale-[1.03] hover:grayscale-0"
              />
            </div>
          </div>

          <div className="min-w-0">
            <SectionHeader index="03" kicker={kicker} title={title} />
            <div className="mt-8 space-y-5">
              {bio.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-xl leading-relaxed text-foreground"
                      : "text-lg leading-relaxed text-muted-foreground"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 border-t border-rule lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-7 pr-4 ${i % 2 === 1 ? "pl-4 border-l border-rule" : ""} ${
                i >= 2 ? "border-t border-rule lg:border-t-0" : ""
              } ${i === 2 ? "lg:pl-4 lg:border-l" : ""}`}
            >
              <dd className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-primary">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 text-[15px] text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
