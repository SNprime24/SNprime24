const fs = require('fs');
const path = require('path');

// The daily workflow (.github/workflows/profile-cards.yml) writes these files.
const CARDS_DIR = 'assets/cards';
const STATS_FILE = path.join(__dirname, '..', '..', 'assets', 'data', 'stats.json');

const HALF = 414;
const FULL = 840;

// An <img> of one card. With a link, the card opens the link.
function card(file, alt, { width = HALF, link } = {}) {
  const img = `<img src="${CARDS_DIR}/${file}" width="${width}" alt="${alt}">`;
  return link ? `<a href="${link}">${img}</a>` : img;
}

// A screen of this width or less shows the half-width card in place of the wide card.
const PHONE_WIDTH = 700;

// The wide card on a large screen, and the half-width card on a phone.
// `name` is the card name with no size, for example `codeforces` for codeforces.svg and codeforces-full.svg.
function sizedCard(name, alt, { link } = {}) {
  const picture = `<picture><source media="(max-width: ${PHONE_WIDTH}px)" srcset="${CARDS_DIR}/${name}.svg">`
    + `<img src="${CARDS_DIR}/${name}-full.svg" width="${FULL}" alt="${alt}"></picture>`;
  return link ? `<a href="${link}">${picture}</a>` : picture;
}

// One centred row of cards.
function row(...cards) {
  return `<p align="center">${cards.join(' ')}</p>`;
}

// The last stats.json, or null when the workflow has not run yet.
function readStats() {
  try {
    return JSON.parse(fs.readFileSync(STATS_FILE, 'utf8'));
  } catch {
    return null;
  }
}

module.exports = { card, sizedCard, row, readStats, HALF, FULL };
