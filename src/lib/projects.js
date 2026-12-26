export const EXCLUDED_REPOS = new Set(['burkakoo', 'my-portfolio', 'personal-website']);

function uniqueStrings(values) {
  const seen = new Set();
  const result = [];
  for (const value of values) {
    if (typeof value !== 'string') continue;
    const trimmed = value.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(trimmed);
  }
  return result;
}

export function getRepoSlug(githubUrl) {
  if (typeof githubUrl !== 'string') return '';
  return githubUrl.trim().split('/').filter(Boolean).pop()?.toLowerCase() ?? '';
}

export function formatRepoTitle(name) {
  if (typeof name !== 'string') return '';
  return name
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function normalizeHomepage(url) {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  const candidate = trimmed.startsWith('//')
    ? `https:${trimmed}`
    : /^[a-z][a-z0-9+.-]*:/i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return parsed.href;
  } catch {
    return '';
  }
}

export function buildTagsFromRepo(repo) {
  const topics = Array.isArray(repo?.topics)
    ? repo.topics.filter(
        (topic) => typeof topic === 'string' && topic.toLowerCase() !== 'portfolio',
      )
    : [];
  const uniqueTopics = uniqueStrings(topics);
  if (uniqueTopics.length > 0) return uniqueTopics.slice(0, 4);
  return typeof repo?.language === 'string' && repo.language.trim()
    ? [repo.language.trim()]
    : ['GitHub'];
}

export function normalizeProject(project) {
  if (!project || typeof project !== 'object') return null;
  if (typeof project.title !== 'string' || !project.title.trim()) return null;
  if (typeof project.description !== 'string' || !project.description.trim()) return null;
  if (typeof project.github !== 'string' || !project.github.trim()) return null;
  if (!Array.isArray(project.tags)) return null;

  const tags = uniqueStrings(project.tags);
  if (tags.length === 0) return null;

  return {
    title: project.title.trim(),
    description: project.description.trim(),
    tags,
    github: project.github.trim(),
    homepage: normalizeHomepage(project.homepage),
  };
}

export function normalizeCachedProjects(items) {
  if (!Array.isArray(items)) return null;
  const seen = new Set();
  const normalized = [];
  for (const item of items) {
    const project = normalizeProject(item);
    if (!project) continue;
    const key = project.github.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    normalized.push(project);
  }
  return normalized;
}

export function mergeWithCuratedProjects(repos, curatedProjects = []) {
  const curated = (Array.isArray(curatedProjects) ? curatedProjects : [])
    .map(normalizeProject)
    .filter(Boolean);
  const curatedBySlug = new Map(curated.map((project) => [getRepoSlug(project.github), project]));

  const safeRepos = Array.isArray(repos)
    ? repos.filter((repo) => repo && typeof repo === 'object')
    : [];

  // Only repos explicitly tagged `portfolio` are auto-discovered. A mere
  // description is not enough, otherwise any scratch repo changes the
  // ordering of the curated "Selected work" list.
  const discovered = safeRepos
    .filter((repo) => {
      if (repo.fork || repo.private) return false;
      if (typeof repo.name !== 'string' || !repo.name.trim()) return false;
      const slug = repo.name.toLowerCase();
      if (EXCLUDED_REPOS.has(slug) || curatedBySlug.has(slug)) return false;
      const hasPortfolioTopic =
        Array.isArray(repo.topics) &&
        repo.topics.some(
          (topic) => typeof topic === 'string' && topic.toLowerCase() === 'portfolio',
        );
      return hasPortfolioTopic;
    })
    .map((repo) =>
      normalizeProject({
        title: formatRepoTitle(repo.name),
        description:
          typeof repo.description === 'string' && repo.description.trim()
            ? repo.description.trim()
            : 'Open-source project repository on GitHub.',
        tags: buildTagsFromRepo(repo),
        github: repo.html_url,
        homepage: repo.homepage,
      }),
    )
    .filter(Boolean);

  const reposBySlug = new Map(
    safeRepos
      .filter((repo) => typeof repo.name === 'string')
      .map((repo) => [repo.name.toLowerCase(), repo]),
  );
  const enrichedCurated = curated.map((project) => {
    const repo = reposBySlug.get(getRepoSlug(project.github));
    if (!repo) return project;
    return {
      ...project,
      homepage: normalizeHomepage(repo.homepage) || project.homepage,
    };
  });

  const seen = new Set();
  return [...discovered, ...enrichedCurated].filter((project) => {
    const key = project.github.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
