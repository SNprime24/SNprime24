const { card, row } = require('../lib/cards');

function buildCodingProfilesSection({ platforms }) {
  const leetcode = `https://leetcode.com/u/${platforms.leetcode.username}/`;
  const codeforces = `https://codeforces.com/profile/${platforms.codeforces.username}`;
  const codechef = `https://www.codechef.com/users/${platforms.codechef.username}`;

  return `## 🧠 Coding Profiles

${row(
    card('leetcode.svg', `LeetCode problems of ${platforms.leetcode.username}`, { link: leetcode }),
    card('leetcode-contest.svg', `LeetCode contests of ${platforms.leetcode.username}`, { link: leetcode }),
  )}
${row(
    card('codeforces.svg', `Codeforces rating of ${platforms.codeforces.username}`, { link: codeforces }),
    card('codechef.svg', `CodeChef rating of ${platforms.codechef.username}`, { link: codechef }),
  )}`;
}

module.exports = { buildCodingProfilesSection };
