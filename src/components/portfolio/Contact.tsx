import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";
import { SectionHeader } from "./shared";
import { profile } from "@/data/profile";

type ContactCard = {
  iconSrc: string;
  label: string;
  value: string;
  href: string;
};

function buildContacts(): ContactCard[] {
  const { email, github, linkedin, whatsapp } = profile.social;
  return [
    {
      iconSrc: "/icons/email.png",
      label: "Email",
      value: email,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
    },
    {
      iconSrc: "/icons/github.png",
      label: "GitHub",
      value: github.replace(/^https?:\/\//, ""),
      href: github,
    },
    {
      iconSrc: "/icons/linkedin.png",
      label: "LinkedIn",
      value: linkedin ? linkedin.replace(/^https?:\/\//, "") : "Em breve",
      href: linkedin || "#",
    },
    {
      iconSrc: "/icons/whatsapp.png",
      label: "WhatsApp",
      value: whatsapp || "Em breve",
      href: whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, "")}` : "#",
    },
  ];
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const contacts = buildContacts();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name");
    const email = fd.get("email");
    const message = fd.get("message");
    const subject = encodeURIComponent(`Contato do portfólio — ${name}`);
    const body = encodeURIComponent(`Nome: ${name}\nEmail: ${email}\n\n${message}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.social.email,
    )}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 600);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          kicker="Contato"
          title={profile.contact.title}
          subtitle={profile.contact.subtitle}
        />

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
          <div className="min-w-0 space-y-3">
            {contacts.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ x: 4 }}
                data-spotlight
                className="flex items-center gap-4 glass-strong rounded-2xl p-4 hover:bg-white/10 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground grid place-items-center shadow-glow overflow-hidden">
                  <img src={c.iconSrc} alt={c.label} className="w-7 h-7 object-contain" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    {c.label}
                  </div>
                  <div className="font-medium text-lg truncate">{c.value}</div>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="text-xs uppercase tracking-widest text-muted-foreground"
                  htmlFor="name"
                >
                  Nome
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="mt-1.5 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-base outline-none focus:border-primary transition"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label
                  className="text-xs uppercase tracking-widest text-muted-foreground"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1.5 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-base outline-none focus:border-primary transition"
                  placeholder="voce@email.com"
                />
              </div>
            </div>
            <div>
              <label
                className="text-xs uppercase tracking-widest text-muted-foreground"
                htmlFor="message"
              >
                Mensagem
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-1.5 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-base outline-none focus:border-primary transition resize-none"
                placeholder="Conte sobre seu projeto..."
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-primary to-primary-glow text-primary-foreground px-5 py-3.5 text-base font-medium shadow-glow hover:opacity-95 transition disabled:opacity-60"
            >
              {sent ? (
                <>
                  <Check size={16} /> Enviado
                </>
              ) : (
                <>
                  <Send size={16} /> Enviar mensagem
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
