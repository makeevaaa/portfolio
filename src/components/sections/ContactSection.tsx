import { Mail } from "lucide-react";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/data/socialLinks";

export function ContactSection() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Контакты"
          title="Связаться с разработчиком"
          description="Открыта к новым проектам, фрилансу и стажировкам. Самый быстрый способ связи — Telegram или email."
          className="mx-auto text-center"
        />

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex max-w-full items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-violet-700"
        >
          <Mail size={16} aria-hidden className="shrink-0" />
          <span className="break-all">{CONTACT_EMAIL}</span>
        </a>

        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
