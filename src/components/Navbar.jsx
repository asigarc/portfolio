import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { translations } from '../data/translations';
import LanguageToggle from './LanguageToggle';

export default function Navbar({ lang, setLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[lang].nav;

  const navLinks = [
    { href: '#about', label: t.about },
    { href: '#projects', label: t.projects },
    { href: '#skills', label: t.skills },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 flex items-center justify-center font-mono text-sm font-bold text-cyan-400 group-hover:border-cyan-400 transition-colors">
            {'{dev}'}
          </div>
          <span className="font-mono text-sm font-semibold tracking-tight text-slate-100">
            ~/uva-portfolio
          </span>
        </a>

        {/* Navegación escritorio */}
        <nav className="hidden md:flex items-center gap-7 text-sm text-slate-400" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-cyan-400 transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle lang={lang} setLang={setLang} />

          {/* Botón hamburguesa solo en móvil */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
            className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Desplegable móvil */}
      {menuOpen && (
        <nav className="md:hidden px-6 py-4 bg-slate-950/95 border-b border-slate-800 flex flex-col gap-3 text-sm text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-1.5 hover:text-cyan-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}