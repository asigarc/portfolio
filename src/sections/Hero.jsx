import { ChevronRight, Sparkles } from 'lucide-react';
import { translations } from '../data/translations';
import { profile } from '../data/profile';
import SocialLinks from '../components/SocialLinks';
import Reveal from '../components/Reveal';

export default function Hero({ lang }) {
  const t = translations[lang].hero;

  return (
    <section className="py-20 md:py-28 flex flex-col md:flex-row items-center gap-12">
      <Reveal delay={0}>
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.badge}</span>
        </div>

        <div className="space-y-2">
          <p className="font-mono text-cyan-400 text-sm">{t.greeting}</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            {profile.name[lang]}
          </h1>
          <h2 className="text-lg md:text-xl text-slate-400 font-medium">
            {t.role}
          </h2>
        </div>

        <p className="text-slate-400 leading-relaxed max-w-2xl">
          {t.bio}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#projects"
            className="px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
          >
            {t.ctaPrimary}
            <ChevronRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm transition-all"
          >
            {t.ctaSecondary}
          </a>
        </div>

        <SocialLinks />
      </div>
      </Reveal>

      <Reveal delay={200}>
      {/* Avatar Tipográfico Creativo */}
      <div className="w-full max-w-xs md:w-72 shrink-0">
        <div className="relative group">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 opacity-25 blur transition duration-500 group-hover:opacity-50" />
          <div className="relative rounded-2xl bg-slate-900 border border-slate-800 p-6 font-mono text-xs leading-relaxed shadow-2xl">
            <div className="flex items-center gap-1.5 mb-4 pb-3 border-b border-slate-800">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-slate-500">student.json</span>
            </div>
            <div className="space-y-1.5 text-slate-300">
              <p><span className="text-cyan-400">"university"</span>: <span className="text-emerald-400">"UVa"</span>,</p>
              <p><span className="text-cyan-400">"degree"</span>: <span className="text-emerald-400">"Ing. Informática"</span>,</p>
              <p><span className="text-cyan-400">"location"</span>: <span className="text-emerald-400">"Valladolid, ES"</span>,</p>
              <p><span className="text-cyan-400">"status"</span>: [</p>
              <p className="pl-4 text-amber-300">"Prácticas / Internship",</p>
              <p className="pl-4 text-amber-300">"TFG / Thesis"</p>
              <p>]</p>
            </div>
          </div>
        </div>
      </div>
      </Reveal>
    </section>
  );
}