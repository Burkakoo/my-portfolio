import { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import ErrorBoundary from './components/ErrorBoundary';
import { PROFILE } from './data/profile';
import { getInitialDarkMode } from './lib/theme';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => getInitialDarkMode());

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className={darkMode ? 'dark' : 'light-theme'}>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 selection:bg-cyan-700 selection:text-white dark:bg-slate-950 dark:text-slate-100 dark:selection:bg-cyan-300 dark:selection:text-slate-950">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main>
          <Hero />
          <About />
          <Skills />
          <ErrorBoundary>
            <Projects />
          </ErrorBoundary>
          <Contact />
        </main>
        <footer className="border-t border-slate-200 px-6 py-8 dark:border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {PROFILE.name}.
            </p>
            <a
              href="#home"
              className="flex items-center gap-2 transition hover:text-cyan-700 dark:hover:text-cyan-300"
            >
              Back to top <FaArrowUp size={12} />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
