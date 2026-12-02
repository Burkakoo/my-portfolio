import { useState } from 'react';
import { FaBars, FaGithub, FaMoon, FaSun, FaTimes } from 'react-icons/fa';
import profileImage from '../assets/photos/profile.jpg';

export default function Navbar({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);
  const links = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const closeMenu = () => setOpen(false);
  const toggleTheme = () => {
    const nextDarkMode = !darkMode;
    setDarkMode(nextDarkMode);
    localStorage.setItem('theme', nextDarkMode ? 'dark' : 'light');
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/85">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" onClick={closeMenu} className="flex items-center gap-3">
          <img src={profileImage} alt="Burka Muhammed" className="h-10 w-10 rounded-full border border-cyan-700/30 object-cover dark:border-cyan-300/40" />
          <span className="font-semibold tracking-tight text-slate-900 dark:text-white">Burka<span className="text-cyan-700 dark:text-cyan-300">.</span></span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-700 transition hover:text-cyan-700 dark:font-normal dark:text-slate-300 dark:hover:text-cyan-300">
              {link.label}
            </a>
          ))}
          <a href="https://github.com/Burkakoo" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-700 transition hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300">
            <FaGithub size={19} />
          </a>
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
            className="rounded-lg p-1.5 text-slate-700 transition hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300 dark:focus-visible:ring-cyan-300"
          >
            {darkMode ? <FaSun size={17} /> : <FaMoon size={17} />}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
            className="rounded-lg p-1.5 text-slate-700 transition hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300 dark:focus-visible:ring-cyan-300"
          >
            {darkMode ? <FaSun size={17} /> : <FaMoon size={17} />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="rounded-lg p-1.5 text-slate-700 transition hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300 dark:focus-visible:ring-cyan-300"
          >
            {open ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-200/80 bg-slate-50/95 px-6 pb-5 pt-3 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95 dark:shadow-slate-950/60 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200/60 hover:text-cyan-700 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
