import { useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Navbar from './components/Navbar';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') !== 'light');

  return (
    <div className={darkMode ? 'dark' : 'light-theme'}>
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-300 selection:text-slate-950 dark:bg-slate-950">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <footer className="border-t border-white/10 px-6 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Burka Muhammed Hussien.</p>
            <a href="#home" className="flex items-center gap-2 transition hover:text-cyan-300">
              Back to top <FaArrowUp size={12} />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
