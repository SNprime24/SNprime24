const { card, row, readStats } = require('../lib/cards');

// The repo cards show the top repos by stars, in the order of topRepos in stats.json.
// The cards exist for a maximum of 6 repos.
const MAX_CARDS = 6;

function buildRepoShowcaseSection({ github, repoShowcase }) {
  const topRepos = readStats()?.platforms?.github?.data?.topRepos ?? [];
  const count = Math.min(repoShowcase.count || 4, MAX_CARDS, topRepos.length);
  const cards = topRepos
    .slice(0, count)
    .map((repo, i) => card(`github-repo-${i + 1}.svg`, `${repo.name} repository`, { link: `https://github.com/${github.username}/${repo.name}` }));

  const rows = [];
  for (let i = 0; i < cards.length; i += 2) rows.push(row(...cards.slice(i, i + 2)));

  return `## 📌 Repository Showcase

${rows.length > 0 ? rows.join('\n') : '_No repositories to showcase yet._'}`;
}

module.exports = { buildRepoShowcaseSection };
