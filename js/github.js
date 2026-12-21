// Load public repositories from the GitHub API and merge them with the data files.
// New repos get a card automatically. Curated repos keep their longer text,
// but stars, license, update month and live link come from live GitHub data.
const API = 'https://api.github.com/users/Sp20078/repos?per_page=100&sort=updated';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const KEY = { Python: 'python', TypeScript: 'ts', JavaScript: 'js', Dart: 'dart', CSS: 'web', HTML: 'web', SCSS: 'web', Vue: 'web', Svelte: 'web', Astro: 'web' };

export const monthYear = iso => {
  const d = new Date(iso);
  return isNaN(d) ? '' : `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

const liveUrl = r => {
  const h = (r.homepage || '').trim();
  return /^https?:\/\//i.test(h) ? h : '';
};

const licenseOf = r => {
  const id = r.license?.spdx_id;
  return id && id !== 'NOASSERTION' ? id : 'None';
};

const cut = (s, max) => (s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s);

const prettyName = name => name.split(/[-_]+/).filter(Boolean)
  .map(w => (/^[A-Z0-9]+$/.test(w) ? w : w[0].toUpperCase() + w.slice(1)))
  .join(' ');

/* build a project entry from one GitHub repo object */
export function fromRepo(r) {
  const empty = !r.size && !r.language;
  const lang = r.language || (empty ? 'Empty' : 'Other');
  const topics = (r.topics || []).map(t => t.replace(/[-_]/g, ' '));
  const updated = monthYear(r.pushed_at || r.updated_at);
  const live = liveUrl(r);
  const license = licenseOf(r);
  const desc = (r.description || '').trim();
  const what = empty
    ? 'An empty repository — a placeholder for a new idea.'
    : desc || 'A public project on my GitHub. Open the repo to see the code.';
  const points = [];
  if (!empty) points.push(`Main language: ${lang}`);
  if (updated) points.push(`Last updated: ${updated}`);
  if (topics.length) points.push(`Topics: ${topics.join(', ')}`);
  if (license !== 'None') points.push(`Open source under the ${license} license`);
  if (live) points.push(`Live demo: ${live}`);
  if (empty) points.push('No files yet');
  const tags = [...new Set([...(empty ? ['Empty'] : [...topics, lang]), ...(license !== 'None' ? [license] : [])])].filter(Boolean);
  return {
    id: `gh-${r.id}`,
    name: prettyName(r.name),
    repo: r.name,
    lang, key: KEY[lang] || 'other',
    tagline: cut(what, 180),
    desc: empty
      ? 'This repository is empty with no commits yet. It is reserved for an upcoming build.'
      : `${desc || 'A public project on my GitHub.'} It is written mainly in ${lang}${updated ? ` and was last updated in ${updated}` : ''}.`,
    points,
    tags: tags.length ? tags : ['Project'],
    stars: r.stargazers_count || 0,
    license, updated,
    live,
    status: empty ? 'Empty repository' : '',
    pushed: r.pushed_at || r.updated_at || ''
  };
}

/* fetch all public repos and merge them with the curated list */
export async function loadProjects(curated) {
  const res = await fetch(API, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const repos = (await res.json()).filter(r => !r.private);
  const byName = new Map(repos.map(r => [r.name.toLowerCase(), r]));
  const used = new Set();
  const out = [];
  for (const p of curated) {
    const r = byName.get(p.repo.toLowerCase());
    if (!r) continue; // repo is gone or not public any more: GitHub is the source of truth
    used.add(r.id);
    const apiLicense = r.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION' ? r.license.spdx_id : '';
    out.push({
      ...p,
      stars: r.stargazers_count ?? p.stars ?? 0,
      license: apiLicense || p.license || 'None',
      updated: monthYear(r.pushed_at || r.updated_at) || p.updated,
      live: p.live || liveUrl(r),
      pushed: r.pushed_at || r.updated_at || ''
    });
  }
  for (const r of repos) {
    if (!used.has(r.id)) out.push(fromRepo(r));
  }
  return out;
}
