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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" onClick={closeMenu} className="flex items-center gap-3">
          <img src={profileImage} alt="Burka Muhammed" className="h-10 w-10 rounded-full border border-cyan-300/40 object-cover" />
          <span className="font-semibold tracking-tight text-white">Burka<span className="text-cyan-300">.</span></span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-cyan-300">
              {link.label}
            </a>
          ))}
          <a href="https://github.com/Burkakoo" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-300 transition hover:text-cyan-300">
            <FaGithub size={19} />
          </a>
          <button onClick={toggleTheme} aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`} className="text-slate-300 transition hover:text-cyan-300">
            {darkMode ? <FaSun size={17} /> : <FaMoon size={17} />}
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button onClick={toggleTheme} aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`} className="text-slate-300 transition hover:text-cyan-300">
            {darkMode ? <FaSun size={17} /> : <FaMoon size={17} />}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle navigation menu" className="text-slate-300">
            {open ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-6 pb-5 pt-3 md:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu} className="block py-3 text-sm text-slate-300">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
