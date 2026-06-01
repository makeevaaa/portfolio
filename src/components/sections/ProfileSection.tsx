import { Briefcase, MapPin, Target } from "lucide-react";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { PROFILE } from "@/data/profile";

const META_ITEMS = [
  { icon: MapPin, label: "Локация", value: PROFILE.location },
  { icon: Briefcase, label: "Формат", value: PROFILE.workFormat },
  { icon: Target, label: "Цель", value: PROFILE.goal },
];

export function ProfileSection() {
  return (
    <section id="profile" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Профиль"
          title="О разработчике"
          description="Кратко о специализации, формате работы и направлении развития."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-base leading-relaxed text-slate-700">
              {PROFILE.about}
            </p>
          </div>
          <ul className="space-y-4">
            {META_ITEMS.map((item) => (
              <li
                key={item.label}
                className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <span
                  aria-hidden
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700"
                >
                  <item.icon size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-700">{item.value}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
