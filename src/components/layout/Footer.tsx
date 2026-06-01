import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-10 text-slate-300">
      <div className="mx-auto flex max-w-6xl xl:max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-base font-semibold text-white">DevProfile Hub</p>
          <p className="mt-1 text-sm text-slate-400">
            Портфолио веб-разработчика — {PROFILE.name}.
          </p>
        </div>
        <p className="text-xs text-slate-500">
          © 2026 · Учебный проект НИТУ МИСИС
        </p>
      </div>
    </footer>
  );
}
