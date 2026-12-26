import { FaArrowRight, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import profileImage from '../assets/photos/profile-hero.webp';
import { PROFILE } from '../data/profile';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-20 pt-32 sm:pb-24 sm:pt-44">
      <div className="pointer-events-none absolute left-1/2 top-20 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-400/10" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-300 sm:text-sm sm:tracking-[0.3em]">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-7xl">
            Building useful products for the{' '}
            <span className="text-cyan-700 dark:text-cyan-300">real world.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            I&apos;m {PROFILE.name}, a full-stack web and mobile developer working with MERN, .NET,
            and React Native. I turn complex ideas into clean, reliable digital experiences.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-full bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800 dark:bg-cyan-300 dark:text-slate-950 dark:hover:bg-cyan-200"
            >
              Explore my work <FaArrowRight size={13} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-full border border-slate-300 bg-white/80 px-6 py-3 font-semibold text-slate-800 transition hover:border-cyan-700 hover:text-cyan-700 dark:border-white/15 dark:bg-transparent dark:text-slate-200 dark:hover:border-cyan-300 dark:hover:text-cyan-300"
            >
              Let&apos;s talk
            </a>
          </div>
          <div className="mt-9 flex items-center gap-5 text-slate-600 dark:text-slate-400">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition hover:text-cyan-700 dark:hover:text-cyan-300"
            >
              <FaGithub size={20} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition hover:text-cyan-700 dark:hover:text-cyan-300"
            >
              <FaLinkedinIn size={20} />
            </a>
            <span className="h-px w-16 bg-slate-300 dark:bg-white/15" />
            <span className="text-sm">Open to opportunities</span>
          </div>
        </div>
        <div className="relative mx-auto lg:ml-auto">
          <div className="absolute -inset-4 rounded-[2rem] border border-cyan-700/15 dark:border-cyan-300/20" />
          <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-100 dark:bg-slate-900">
            <img
              src={profileImage}
              alt={PROFILE.name}
              width="768"
              height="768"
              loading="eager"
              decoding="async"
              className="relative h-72 w-72 object-cover sm:h-96 sm:w-96"
            />
            <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-slate-900/10 dark:bg-gradient-to-t dark:from-slate-950/25 dark:via-transparent dark:to-transparent dark:ring-white/10" />
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-slate-200 bg-white/95 px-5 py-4 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-900/90 dark:shadow-2xl">
            <p className="text-2xl font-semibold text-slate-900 dark:text-white">
              {PROFILE.projectsShipped}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">projects shipped</p>
          </div>
        </div>
      </div>
    </section>
  );
}
