import { describe, expect, it } from 'vitest';
import {
  buildTagsFromRepo,
  formatRepoTitle,
  getRepoSlug,
  mergeWithCuratedProjects,
  normalizeCachedProjects,
  normalizeHomepage,
} from './projects.js';

const curated = [
  {
    title: 'Curated Thing',
    description: 'Hand-picked project.',
    tags: ['React'],
    github: 'https://github.com/Burkakoo/CuratedThing',
  },
];

describe('getRepoSlug', () => {
  it('handles trailing slashes and non-strings', () => {
    expect(getRepoSlug('https://github.com/Burkakoo/OEMSP/')).toBe('oemsp');
    expect(getRepoSlug(undefined)).toBe('');
  });
});

describe('formatRepoTitle', () => {
  it('title-cases hyphenated names', () => {
    expect(formatRepoTitle('my-cool_app')).toBe('My Cool App');
    expect(formatRepoTitle(null)).toBe('');
  });
});

describe('normalizeHomepage', () => {
  it('adds https and validates protocols', () => {
    expect(normalizeHomepage('example.com')).toBe('https://example.com/');
    expect(normalizeHomepage('//example.com/x')).toBe('https://example.com/x');
    expect(normalizeHomepage('javascript:alert(1)')).toBe('');
    expect(normalizeHomepage('data:text/html,hi')).toBe('');
    expect(normalizeHomepage('   ')).toBe('');
    expect(normalizeHomepage(null)).toBe('');
  });
});

describe('buildTagsFromRepo', () => {
  it('drops the portfolio topic, dedupes, and falls back to language', () => {
    expect(
      buildTagsFromRepo({ topics: ['portfolio', 'React', 'react', 1], language: 'Go' }),
    ).toEqual(['React']);
    expect(buildTagsFromRepo({ topics: [], language: 'TypeScript' })).toEqual(['TypeScript']);
    expect(buildTagsFromRepo({})).toEqual(['GitHub']);
  });
});

describe('mergeWithCuratedProjects', () => {
  it('only auto-discovers portfolio-tagged repos and keeps curated entries', () => {
    const repos = [
      {
        name: 'scratch',
        description: 'has a description but no topic',
        html_url: 'https://github.com/Burkakoo/scratch',
      },
      {
        name: 'shiny-project',
        description: 'Shiny.',
        topics: ['portfolio', 'React'],
        html_url: 'https://github.com/Burkakoo/shiny-project',
      },
      {
        name: 'CuratedThing',
        homepage: 'curated.example.com',
        html_url: 'https://github.com/Burkakoo/CuratedThing',
      },
      {
        name: 'a-fork',
        fork: true,
        topics: ['portfolio'],
        html_url: 'https://github.com/Burkakoo/a-fork',
      },
      {
        name: 'my-portfolio',
        topics: ['portfolio'],
        html_url: 'https://github.com/Burkakoo/my-portfolio',
      },
      null,
      { name: 42, topics: ['portfolio'], html_url: 'https://github.com/Burkakoo/bad' },
    ];

    const merged = mergeWithCuratedProjects(repos, curated);
    expect(merged.map((project) => project.title)).toEqual(['Shiny Project', 'Curated Thing']);
    expect(merged[1].homepage).toBe('https://curated.example.com/');
  });

  it('falls back to curated projects for malformed API payloads', () => {
    expect(mergeWithCuratedProjects(null, curated)).toHaveLength(1);
    expect(mergeWithCuratedProjects('nope', curated)).toHaveLength(1);
  });
});

describe('normalizeCachedProjects', () => {
  it('rejects non-arrays and drops malformed/dup entries instead of crashing render', () => {
    expect(normalizeCachedProjects({ items: [] })).toBeNull();
    const result = normalizeCachedProjects([
      {
        title: 'Ok',
        description: 'd',
        tags: ['React', 'react'],
        github: 'https://github.com/x/y',
        homepage: 'javascript:alert(1)',
      },
      { title: 'Missing tags', description: 'd', github: 'https://github.com/x/z' },
      { title: 'Dup', description: 'd', tags: ['Go'], github: 'https://github.com/x/y' },
      null,
    ]);
    expect(result).toEqual([
      {
        title: 'Ok',
        description: 'd',
        tags: ['React'],
        github: 'https://github.com/x/y',
        homepage: '',
      },
    ]);
  });
});
