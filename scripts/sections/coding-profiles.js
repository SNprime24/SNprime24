const { card, row, FULL } = require('../lib/cards');

function buildCodingProfilesSection({ platforms }) {
  const leetcode = `https://leetcode.com/u/${platforms.leetcode.username}/`;
  const codeforces = `https://codeforces.com/profile/${platforms.codeforces.username}`;
  const codechef = `https://www.codechef.com/users/${platforms.codechef.username}`;
  const wide = (file, alt, link) => row(card(file, alt, { width: FULL, link }));

  return `## 🧠 Coding Profiles

${wide('leetcode-full.svg', `LeetCode problems of ${platforms.leetcode.username}`, leetcode)}
${wide('leetcode-contest-full.svg', `LeetCode contests of ${platforms.leetcode.username}`, leetcode)}
${wide('codeforces-full.svg', `Codeforces rating of ${platforms.codeforces.username}`, codeforces)}
${wide('codechef-full.svg', `CodeChef rating of ${platforms.codechef.username}`, codechef)}`;
}

module.exports = { buildCodingProfilesSection };
