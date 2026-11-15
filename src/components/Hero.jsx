import { FaArrowRight, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import profileImage from '../assets/photos/profile.jpg';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-24 pt-40 sm:pt-48">
      <div className="pointer-events-none absolute left-1/2 top-20 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">Full-stack developer · Ethiopia</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-7xl">
            Building useful products for the <span className="text-cyan-300">real world.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
            I&apos;m Burka Muhammed Hussien, a full-stack web and mobile developer working with MERN, .NET, and React Native. I turn complex ideas into clean, reliable digital experiences.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center gap-3 rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200">
              Explore my work <FaArrowRight size={13} />
            </a>
            <a href="mailto:burkamuhammed12@gmail.com" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300">
              Let&apos;s talk
            </a>
          </div>
          <div className="mt-9 flex items-center gap-5 text-slate-400">
            <a href="https://github.com/Burkakoo" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-cyan-300"><FaGithub size={20} /></a>
            <a href="https://www.linkedin.com/in/burkalink" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-cyan-300"><FaLinkedinIn size={20} /></a>
            <span className="h-px w-16 bg-white/15" />
            <span className="text-sm">Open to opportunities</span>
          </div>
        </div>
        <div className="relative mx-auto lg:ml-auto">
          <div className="absolute -inset-4 rounded-[2rem] border border-cyan-300/20" />
          <img src={profileImage} alt="Burka Muhammed Hussien" className="relative h-72 w-72 rounded-[1.75rem] object-cover grayscale-[15%] sm:h-96 sm:w-96" />
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-2xl backdrop-blur">
            <p className="text-2xl font-semibold text-white">11+</p>
            <p className="text-xs text-slate-400">projects shipped</p>
          </div>
        </div>
      </div>
    </section>
  );
}
