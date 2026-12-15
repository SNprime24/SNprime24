const { card, row, FULL } = require('../lib/cards');

function buildGitHubStatsSection({ github, hero }) {
  const profile = `https://github.com/${github.username}`;
  return `## 📊 GitHub Stats

${row(card('github-full.svg', `${hero.name}'s GitHub contributions as a city`, { width: FULL, link: profile }))}
${row(card('github-languages-full.svg', `${hero.name}'s top languages`, { width: FULL }))}`;
}

module.exports = { buildGitHubStatsSection };
