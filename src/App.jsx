import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';
import Reveal from './components/Reveal';
import AmbientBackground from './components/AmbientBackground';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const [lang, setLang] = useState('es');

  return (
    <div className="min-h-screen text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 relative">
      <AmbientBackground />

      <Navbar lang={lang} setLang={setLang} />

      <main className="max-w-5xl mx-auto px-6">
        <Hero lang={lang} />
        <About lang={lang} />
      </main>

      <Projects lang={lang} />

      <main className="max-w-5xl mx-auto px-6">
        <Skills lang={lang} />
        <Reveal>
          <Contact lang={lang} />
        </Reveal>
      </main>

      <Reveal delay={100}>
        <Footer lang={lang} />
      </Reveal>

      <Analytics />
    </div>
  );
}