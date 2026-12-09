import { translations } from '../data/translations';
import { skillsData } from '../data/skills';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';

export default function Skills({ lang }) {
  const t = translations[lang].skills;

  return (
    <section id="skills" className="py-16 border-t border-slate-800/80">
      <Reveal>
        <SectionTitle title={t.title} />
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillsData.map((cat, index) => (
          <Reveal key={cat.id} delay={index * 150} className="h-full">
            <div className="h-full p-6 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1">
              <h4 className="font-mono text-sm text-cyan-400 mb-4">{cat.name[lang]}</h4>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={`${cat.id}-${skill}`}
                    className="px-3 py-1.5 rounded-lg bg-slate-950/90 border border-slate-800 text-sm text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}