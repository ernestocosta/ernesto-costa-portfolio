import { Github, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 mt-10">
      <div className="mx-auto max-w-6xl px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground grid place-items-center font-display font-bold text-sm">
            {profile.initials}
          </div>
          <div>
            <div className="font-display font-semibold text-base">{profile.fullName}</div>
            <div className="text-sm text-muted-foreground">{profile.footer.tagline}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 grid place-items-center rounded-xl glass hover:bg-white/10 transition"
          >
            <Github size={16} />
          </a>
          <a
            href={`mailto:${profile.social.email}`}
            aria-label="Email"
            className="w-10 h-10 grid place-items-center rounded-xl glass hover:bg-white/10 transition"
          >
            <Mail size={16} />
          </a>
        </div>

        <p className="text-xs text-muted-foreground text-center sm:text-right">
          © {year} {profile.fullName}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
