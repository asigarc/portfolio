import { Mail, CheckCircle2 } from 'lucide-react';
import { LinkedinIcon } from '../icons/SocialIcons';
import { translations } from '../data/translations';
import { profile } from '../data/profile';
import { useCopyEmail } from '../hooks/useCopyEmail';

export default function Contact({ lang }) {
  const t = translations[lang].contact;
  const { copied, copyEmail } = useCopyEmail(profile.email);

  return (
    <section id="contact" className="py-20 border-t border-slate-800/80 text-center">
      <div className="max-w-xl mx-auto space-y-6">
        <h3 className="text-3xl font-bold text-white">{t.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{t.desc}</p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <button
            onClick={copyEmail}
            className="px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm flex items-center gap-2 transition-all cursor-pointer"
          >
            {copied ? <CheckCircle2 className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
            {copied ? t.copied : t.emailBtn}
          </button>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium text-sm flex items-center gap-2 transition-all"
          >
            <LinkedinIcon className="w-4 h-4 text-cyan-400" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}