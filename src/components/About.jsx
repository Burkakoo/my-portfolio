import { FaCode, FaDatabase, FaLayerGroup } from 'react-icons/fa';

export default function About() {
  const highlights = [
    { icon: FaLayerGroup, title: 'Product-minded', text: 'I care about the problem behind the feature and the people using it.' },
    { icon: FaCode, title: 'End to end', text: 'From responsive interfaces to secure APIs, databases, and deployment.' },
    { icon: FaDatabase, title: 'Built to scale', text: 'Thoughtful architecture, role-based access, and maintainable code.' },
  ];

  return (
    <section id="about" className="border-y border-white/10 bg-slate-900/50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">About me</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">More than just code.</h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-300">
              I&apos;m a Software Engineering student at Haramaya University and co-founder of Afran Tech Hub. My work sits at the intersection of thoughtful product design and dependable engineering.
            </p>
            <p className="mt-5 leading-7 text-slate-400">
              I enjoy creating platforms that make education, operations, and everyday work simpler. Whether I&apos;m designing a role-based education system or a focused mobile experience, I bring curiosity, ownership, and a bias toward shipping.
            </p>
          </div>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-6">
              <Icon className="text-cyan-300" size={21} />
              <h3 className="mt-5 font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
