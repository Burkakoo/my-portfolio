const groups = [
  { title: 'Frontend', items: ['React', 'React Native', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Redux'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'ASP.NET Core', 'REST APIs', 'JWT Auth', 'Chapa'] },
  { title: 'Data & tools', items: ['MongoDB', 'MySQL', 'Git & GitHub', 'Docker', 'Postman', 'Vercel'] },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Toolkit</p>
        <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Tools I use to build.</h2>
          <p className="max-w-sm text-sm leading-6 text-slate-400">A practical stack for shipping polished interfaces and dependable products.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-7">
              <h3 className="font-semibold text-white">{group.title}</h3>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => <span key={item} className="rounded-full bg-white/5 px-3 py-2 text-sm text-slate-300">{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
