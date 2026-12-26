import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa';
import { PROFILE } from '../data/profile';

const socialLinks = [
  { href: `mailto:${PROFILE.email}`, label: PROFILE.email, icon: FaEnvelope },
  {
    href: PROFILE.telegramUrl,
    label: PROFILE.telegramHandle,
    icon: FaTelegramPlane,
    external: true,
  },
  { href: PROFILE.githubUrl, label: 'GitHub', icon: FaGithub, external: true },
  { href: PROFILE.linkedinUrl, label: 'LinkedIn', icon: FaLinkedinIn, external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl rounded-3xl border border-cyan-700/20 bg-cyan-50/70 p-8 dark:border-cyan-300/20 dark:bg-cyan-300/5 sm:p-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
              Get in touch
            </p>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
              Have an idea? Let&apos;s make it real.
            </h2>
            <p className="mt-6 max-w-xl leading-7 text-slate-600 dark:text-slate-400">
              I&apos;m open to internships, freelance projects, and conversations about building
              products that matter.
            </p>
          </div>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex w-fit items-center gap-3 rounded-full bg-cyan-700 px-6 py-3 font-semibold text-white transition hover:bg-cyan-800 dark:bg-cyan-300 dark:text-slate-950 dark:hover:bg-cyan-200"
          >
            Say hello <FaArrowRight size={13} />
          </a>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 text-sm text-slate-600 dark:border-white/10 dark:text-slate-400 sm:flex sm:flex-wrap sm:gap-6">
          {socialLinks.map(({ href, label, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="flex items-center gap-2 transition hover:text-cyan-700 dark:hover:text-cyan-300"
            >
              <Icon /> {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
