import { useEffect, useState } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { PROFILE } from '../data/profile';
import { curatedProjects } from '../data/projects';
import { mergeWithCuratedProjects, normalizeCachedProjects } from '../lib/projects';

const CACHE_KEY = 'burka_portfolio_github_projects_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

export default function Projects() {
  const [projects, setProjects] = useState(curatedProjects);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubProjects() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          const items = normalizeCachedProjects(cached?.items);
          if (items && Date.now() - cached.timestamp < CACHE_TTL_MS) {
            setProjects(items);
            return;
          }
        }
      } catch {
        // Ignore storage/parse errors and fetch fresh data.
      }

      try {
        const response = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=100`,
          { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal },
        );
        if (!response.ok) return;
        const repos = await response.json();
        if (!Array.isArray(repos)) return;

        const merged = mergeWithCuratedProjects(repos, curatedProjects);
        setProjects(merged);

        try {
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), items: merged }),
          );
        } catch {
          // Ignore storage quota errors.
        }
      } catch (error) {
        if (error?.name !== 'AbortError') {
          // Keep curated fallback projects on network or rate-limit errors.
        }
      }
    }

    loadGitHubProjects();
    return () => controller.abort();
  }, []);

  return (
    <section
      id="projects"
      className="border-y border-slate-200 bg-slate-100/80 px-6 py-24 dark:border-white/10 dark:bg-slate-900/50"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-700 dark:text-cyan-300">
          Selected work
        </p>
        <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Things I&apos;ve built.
          </h2>
          <a
            href={`https://github.com/${PROFILE.githubUsername}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-700 transition hover:text-cyan-800 dark:font-normal dark:text-cyan-300 dark:hover:text-cyan-200"
          >
            See all repositories <FaExternalLinkAlt size={12} />
          </a>
        </div>
        <div className="mt-12 space-y-4">
          {projects.map((project, index) => {
            const number = String(index + 1).padStart(2, '0');
            return (
              <article
                key={project.github}
                className="group grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-cyan-700/40 hover:shadow-md dark:border-white/10 dark:bg-slate-950/60 dark:shadow-none dark:hover:border-cyan-300/40 sm:grid-cols-[80px_1fr_auto] sm:items-center sm:p-8"
              >
                <span className="font-mono text-sm font-medium text-cyan-700 dark:font-normal dark:text-cyan-300">
                  {number}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs text-slate-500 dark:text-slate-400">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {project.homepage && (
                    <a
                      href={project.homepage}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open live demo for ${project.title}`}
                      title="Live Demo"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-cyan-700 hover:text-cyan-700 dark:border-white/10 dark:text-slate-300 dark:hover:border-cyan-300 dark:hover:text-cyan-300"
                    >
                      <FaExternalLinkAlt size={15} />
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    title="GitHub Repository"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition group-hover:border-cyan-700 group-hover:text-cyan-700 dark:border-white/10 dark:text-slate-300 dark:group-hover:border-cyan-300 dark:group-hover:text-cyan-300"
                  >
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
