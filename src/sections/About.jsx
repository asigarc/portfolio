import { Terminal, GraduationCap, Briefcase, Cpu } from 'lucide-react';
import { translations } from '../data/translations';
import SectionTitle from '../components/SectionTitle';
import Reveal from '../components/Reveal';

const iconMap = {
  uva: GraduationCap,
  intern: Briefcase,
  tfg: Cpu,
};

export default function About({ lang }) {
  const t = translations[lang].about;

  return (
    <section id="about" className="py-16 border-t border-slate-800/80">
      <Reveal>
        <SectionTitle icon={Terminal} title={t.title} />
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {t.cards.map((card, index) => {
          const CardIcon = iconMap[card.icon];
          return (
            <Reveal key={card.id} delay={index * 150} className="h-full">
              <div className="h-full p-6 rounded-xl bg-slate-900/60 backdrop-blur-sm border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-cyan-500/10 group">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">
                  {CardIcon && <CardIcon className="w-5 h-5" />}
                </div>
                <h4 className="text-lg font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors mb-2">
                  {card.title}
                </h4>
                <p className="text-sm lg:text-base text-slate-400 leading-relaxed">{card.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}