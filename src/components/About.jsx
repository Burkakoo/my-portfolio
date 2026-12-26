import { FaCode, FaDatabase, FaLayerGroup } from 'react-icons/fa';

export default function About() {
  const highlights = [
    {
      icon: FaLayerGroup,
      title: 'Product-minded',
      text: 'I care about the problem behind the feature and the people using it.',
    },
    {
      icon: FaCode,
      title: 'End to end',
      text: 'From responsive interfaces to secure APIs, databases, and deployment.',
    },
    {
      icon: FaDatabase,
      title: 'Built to scale',
      text: 'Thoughtful architecture, role-based access, and maintainable code.',
    },
  ];

  return (
    <section
      id="about"
      className="border-y border-slate-200 bg-slate-100/80 px-6 py-24 dark:border-white/10 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
              About me
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              More than just code.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-700 dark:text-slate-300">
              As a Full Stack Developer, I specialize in building scalable and maintainable
              applications. With experience in both web and mobile platforms, I focus on delivering
              high-quality digital experiences using the MERN stack and ASP.NET Core. Currently
              pursuing Software Engineering at Haramaya University.
            </p>
          </div>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-950/60 dark:shadow-none"
            >
              <Icon className="text-cyan-700 dark:text-cyan-300" size={21} />
              <h3 className="mt-5 font-semibold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
