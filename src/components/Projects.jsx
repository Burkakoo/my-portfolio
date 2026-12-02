import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';

const projects = [
  {
    number: '01',
    title: 'Online Education Management System',
    description: 'A scalable education platform for students, instructors, and administrators with role-based access, REST APIs, and document-oriented data modeling.',
    tags: ['MERN', 'TypeScript', 'RBAC'],
    github: 'https://github.com/Burkakoo/OEMSP',
  },
  {
    number: '02',
    title: 'Holistic Department Exam System',
    description: 'A secure centralized exam platform with one-time passwords, timed assessments, submissions, results, and coordinator controls.',
    tags: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Burkakoo/HolisticDepartmentExamSystem',
  },
  {
    number: '03',
    title: 'Employee Management API',
    description: 'A lightweight Node.js and Express API designed for straightforward, secure employee management workflows.',
    tags: ['Node.js', 'Express', 'REST API'],
    github: 'https://github.com/Burkakoo/Employee-management-system',
  },
  {
    number: '04',
    title: 'Bonsa Portfolio',
    description: 'A personal portfolio website for Bonsa H. Mohammed, built with React and Vite and prepared for static deployment.',
    tags: ['React', 'Vite', 'JavaScript'],
    github: 'https://github.com/Burkakoo/Bonsa',
  },
  {
    number: '05',
    title: 'Olyad Portfolio',
    description: 'A personal portfolio and CV website built with React and Vite, including project assets and certificate content.',
    tags: ['React', 'Vite', 'JavaScript'],
    github: 'https://github.com/Burkakoo/Olyad',
  },
  {
    number: '06',
    title: 'EthioPrep',
    description: 'An Ethiopian entrance exam preparation platform with web and mobile experiences, REST APIs, authentication, and MongoDB-backed content.',
    tags: ['React', 'React Native', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Burkakoo/ETHIOPREP_APP',
  },
  {
    number: '07',
    title: 'Dursa Finance Portfolio',
    description: 'A responsive accounting and finance portfolio with practical tools for tax calculation, loans, financial ratios, and inventory valuation.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Finance'],
    github: 'https://github.com/Burkakoo/Dursa',
  },
  {
    number: '08',
    title: 'Grade 12 Entrance Exam Practice',
    description: 'A React-based practice platform that helps Grade 12 students prepare with entrance exam questions and study resources.',
    tags: ['React', 'JavaScript', 'Education'],
    github: 'https://github.com/Burkakoo/Grade-12-Entrance-Exam-Quesion',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-y border-slate-200 bg-slate-100/80 px-6 py-24 dark:border-white/10 dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">Selected work</p>
        <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">Things I&apos;ve built.</h2>
          <a href="https://github.com/Burkakoo?tab=repositories" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-700 transition hover:text-cyan-800 dark:font-normal dark:text-cyan-300 dark:hover:text-cyan-200">
            See all repositories <FaArrowUpRightFromSquare size={12} />
          </a>
        </div>
        <div className="mt-12 space-y-4">
          {projects.map((project) => (
            <article key={project.number} className="group grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-700/40 hover:shadow-md dark:border-white/10 dark:bg-slate-950/60 dark:shadow-none dark:hover:border-cyan-300/40 sm:grid-cols-[80px_1fr_auto] sm:items-center sm:p-8">
              <span className="font-mono text-sm font-medium text-cyan-700 dark:font-normal dark:text-cyan-300">{project.number}</span>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-400">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <span key={tag} className="text-xs text-slate-500 dark:text-slate-400">#{tag}</span>)}
                </div>
              </div>
              <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition group-hover:border-cyan-700 group-hover:text-cyan-700 dark:border-white/10 dark:text-slate-300 dark:group-hover:border-cyan-300 dark:group-hover:text-cyan-300">
                <FaGithub size={18} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
