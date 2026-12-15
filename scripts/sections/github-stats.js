const { sizedCard, row } = require('../lib/cards');

function buildGitHubStatsSection({ github, hero }) {
  const profile = `https://github.com/${github.username}`;
  return `## 📊 GitHub Stats

${row(sizedCard('github', `${hero.name}'s GitHub contributions as a city`, { link: profile }))}
${row(sizedCard('github-languages', `${hero.name}'s top languages`))}`;
}

module.exports = { buildGitHubStatsSection };
