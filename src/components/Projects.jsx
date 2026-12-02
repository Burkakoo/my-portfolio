import { useEffect, useState } from 'react';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';

const GITHUB_USERNAME = 'Burkakoo';
const CACHE_KEY = 'burka_portfolio_github_projects_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;
const EXCLUDED_REPOS = new Set(['burkakoo', 'my-portfolio', 'personal-website', 'oict-oemsp']);

const curatedProjects = [
  {
    title: 'Online Education Management System',
    description: 'A scalable education platform for students, instructors, and administrators with role-based access, REST APIs, and document-oriented data modeling.',
    tags: ['MERN', 'TypeScript', 'RBAC'],
    github: 'https://github.com/Burkakoo/OEMSP',
  },
  {
    title: 'Holistic Department Exam System',
    description: 'A secure centralized exam platform with one-time passwords, timed assessments, submissions, results, and coordinator controls.',
    tags: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Burkakoo/HolisticDepartmentExamSystem',
  },
  {
    title: 'Employee Management API',
    description: 'A lightweight Node.js and Express API designed for straightforward, secure employee management workflows.',
    tags: ['Node.js', 'Express', 'REST API'],
    github: 'https://github.com/Burkakoo/Employee-management-system',
  },
  {
    title: 'Bonsa Portfolio',
    description: 'A personal portfolio website for Bonsa H. Mohammed, built with React and Vite and prepared for static deployment.',
    tags: ['React', 'Vite', 'JavaScript'],
    github: 'https://github.com/Burkakoo/Bonsa',
  },
  {
    title: 'Olyad Portfolio',
    description: 'A personal portfolio and CV website built with React and Vite, including project assets and certificate content.',
    tags: ['React', 'Vite', 'JavaScript'],
    github: 'https://github.com/Burkakoo/Olyad',
  },
  {
    title: 'EthioPrep',
    description: 'An Ethiopian entrance exam preparation platform with web and mobile experiences, REST APIs, authentication, and MongoDB-backed content.',
    tags: ['React', 'React Native', 'Node.js', 'MongoDB'],
    github: 'https://github.com/Burkakoo/ETHIOPREP_APP',
  },
  {
    title: 'Dursa Finance Portfolio',
    description: 'A responsive accounting and finance portfolio with practical tools for tax calculation, loans, financial ratios, and inventory valuation.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Finance'],
    github: 'https://github.com/Burkakoo/Dursa',
  },
  {
    title: 'Grade 12 Entrance Exam Practice',
    description: 'A React-based practice platform that helps Grade 12 students prepare with entrance exam questions and study resources.',
    tags: ['React', 'JavaScript', 'Education'],
    github: 'https://github.com/Burkakoo/Grade-12-Entrance-Exam-Quesion',
  },
];

function getRepoSlug(githubUrl) {
  return githubUrl.split('/').pop()?.toLowerCase() ?? '';
}

function formatRepoTitle(name) {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function normalizeHomepage(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function buildTagsFromRepo(repo) {
  const topics = Array.isArray(repo.topics)
    ? repo.topics.filter((topic) => topic.toLowerCase() !== 'portfolio')
    : [];
  if (topics.length > 0) return topics.slice(0, 4);
  return repo.language ? [repo.language] : ['GitHub'];
}

function mergeWithCuratedProjects(repos) {
  const curatedBySlug = new Map(
    curatedProjects.map((project) => [getRepoSlug(project.github), project]),
  );

  // Discover new repos tagged `portfolio` or given a description (ignoring forks and meta repos)
  const discovered = repos
    .filter((repo) => {
      if (!repo || repo.fork || repo.private) return false;
      const slug = repo.name.toLowerCase();
      if (EXCLUDED_REPOS.has(slug) || curatedBySlug.has(slug)) return false;
      const hasPortfolioTopic = Array.isArray(repo.topics) && repo.topics.includes('portfolio');
      const hasDescription = Boolean(repo.description && repo.description.trim());
      return hasPortfolioTopic || hasDescription;
    })
    .map((repo) => ({
      title: formatRepoTitle(repo.name),
      description: repo.description?.trim() || 'Open-source project repository on GitHub.',
      tags: buildTagsFromRepo(repo),
      github: repo.html_url,
      homepage: normalizeHomepage(repo.homepage),
    }));

  // Enrich curated entries with live homepage/topics from GitHub when available
  const reposBySlug = new Map(repos.map((repo) => [repo.name.toLowerCase(), repo]));
  const enrichedCurated = curatedProjects.map((project) => {
    const repo = reposBySlug.get(getRepoSlug(project.github));
    if (!repo) return project;
    return {
      ...project,
      homepage: normalizeHomepage(repo.homepage) || project.homepage,
    };
  });

  return [...discovered, ...enrichedCurated];
}

export default function Projects() {
  const [projects, setProjects] = useState(curatedProjects);

  useEffect(() => {
    let active = true;

    async function loadGitHubProjects() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.timestamp < CACHE_TTL_MS && Array.isArray(cached.items)) {
            if (active) setProjects(cached.items);
            return;
          }
        }
      } catch {
        // Ignore storage errors and fetch fresh data
      }

      try {
        const response = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
          { headers: { Accept: 'application/vnd.github+json' } },
        );
        if (!response.ok) return;
        const repos = await response.json();
        if (!Array.isArray(repos)) return;

        const merged = mergeWithCuratedProjects(repos);
        if (active) setProjects(merged);

        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), items: merged }));
        } catch {
          // Ignore storage quota errors
        }
      } catch {
        // Keep curated fallback projects on network or rate-limit errors
      }
    }

    loadGitHubProjects();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="projects" className="border-y border-slate-200 bg-slate-100/80 px-6 py-24 dark:border-white/10 dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">Selected work</p>
        <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">Things I&apos;ve built.</h2>
          <a href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-cyan-700 transition hover:text-cyan-800 dark:font-normal dark:text-cyan-300 dark:hover:text-cyan-200">
            See all repositories <FaArrowUpRightFromSquare size={12} />
          </a>
        </div>
        <div className="mt-12 space-y-4">
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, '0');
            return (
              <article key={project.github} className="group grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-700/40 hover:shadow-md dark:border-white/10 dark:bg-slate-950/60 dark:shadow-none dark:hover:border-cyan-300/40 sm:grid-cols-[80px_1fr_auto] sm:items-center sm:p-8">
                <span className="font-mono text-sm font-medium text-cyan-700 dark:font-normal dark:text-cyan-300">{number}</span>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-400">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="text-xs text-slate-500 dark:text-slate-400">#{tag}</span>)}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {project.homepage && (
                    <a href={project.homepage} target="_blank" rel="noreferrer" aria-label={`Open live demo for ${project.title}`} title="Live Demo" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-cyan-700 hover:text-cyan-700 dark:border-white/10 dark:text-slate-300 dark:hover:border-cyan-300 dark:hover:text-cyan-300">
                      <FaArrowUpRightFromSquare size={15} />
                    </a>
                  )}
                  <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} title="GitHub Repository" className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition group-hover:border-cyan-700 group-hover:text-cyan-700 dark:border-white/10 dark:text-slate-300 dark:group-hover:border-cyan-300 dark:group-hover:text-cyan-300">
                    <FaGithub size={18} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
