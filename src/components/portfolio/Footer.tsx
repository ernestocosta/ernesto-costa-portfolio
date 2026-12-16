import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ink border-t border-border">
      <div className="wrap flex flex-col gap-3 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-display font-semibold text-foreground">{profile.fullName}</span> ·{" "}
          {profile.footer.tagline}
        </p>
        <p>© {year}</p>
      </div>
    </footer>
  );
}
