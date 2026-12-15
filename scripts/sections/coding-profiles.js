const { sizedCard, row } = require('../lib/cards');

function buildCodingProfilesSection({ platforms }) {
  const leetcode = `https://leetcode.com/u/${platforms.leetcode.username}/`;
  const codeforces = `https://codeforces.com/profile/${platforms.codeforces.username}`;
  const codechef = `https://www.codechef.com/users/${platforms.codechef.username}`;

  return `## 🧠 Coding Profiles

${row(sizedCard('leetcode', `LeetCode problems of ${platforms.leetcode.username}`, { link: leetcode }))}
${row(sizedCard('leetcode-contest', `LeetCode contests of ${platforms.leetcode.username}`, { link: leetcode }))}
${row(sizedCard('codeforces', `Codeforces rating of ${platforms.codeforces.username}`, { link: codeforces }))}
${row(sizedCard('codechef', `CodeChef rating of ${platforms.codechef.username}`, { link: codechef }))}`;
}

module.exports = { buildCodingProfilesSection };
