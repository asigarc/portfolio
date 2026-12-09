import { translations } from '../data/translations';

export default function Footer({ lang }) {
  return (
    <footer className="border-t border-slate-800/80 py-8 text-center text-xs font-mono text-slate-500">
      {translations[lang].footer}
    </footer>
  );
}