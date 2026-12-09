import { Globe } from 'lucide-react';

export default function LanguageToggle({ lang, setLang }) {
  return (
    <button
      onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-300 transition-all cursor-pointer"
      aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
    >
      <Globe className="w-3.5 h-3.5 text-cyan-400" />
      <span>{lang === 'es' ? 'ES / EN' : 'EN / ES'}</span>
    </button>
  );
}