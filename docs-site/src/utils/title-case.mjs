// English title case for headings, page titles and sidebar labels, applied at build time
// (remark-title-case.mjs for the headings in a page, routeData.ts for titles and the sidebar).
//
// Rules:
// - Every word is capitalised, except the minor words below in the middle of a title.
// - The first and last word, and the word after a colon or dash, are always capitalised.
// - Words that look like code or names are left as written: anything with _ . / \ or a digit
//   (descr_strat.txt, M2EX) and anything with a capital after its first letter (REX, FAQs, iOS).
// - A title ending in "?" is a question, read as a sentence, and is left as written.
// - Running it twice gives the same result.

const MINOR_WORDS = new Set([
  "a", "an", "and", "as", "at", "but", "by", "en", "for", "if", "in", "nor", "of", "on",
  "or", "per", "the", "to", "v", "vs", "via",
]);

/**
 * @param {string} word
 * @param {boolean} force capitalise even a minor word
 */
function caseWord(word, force) {
  const match = word.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u);
  if (!match || !match[2]) {
    return word;
  }
  const [, lead, core, trail] = match;
  if (/[_./\\\d]/.test(core) || /\p{Lu}/u.test(core.slice(1))) {
    return word;
  }
  const lower = core.toLowerCase();
  if (!force && MINOR_WORDS.has(lower)) {
    return lead + lower + trail;
  }
  const cased = core
    .split("-")
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
    .join("-");
  return lead + cased + trail;
}

/**
 * Title-cases a title, or one text piece of a heading that also holds code.
 * @param {string} text
 * @param {{ atStart?: boolean, atEnd?: boolean }} [position] whether the piece starts / ends the heading
 * @returns {string}
 */
export function titleCase(text, position = {}) {
  const { atStart = true, atEnd = true } = position;
  if (typeof text !== "string" || /\?\s*$/.test(text)) {
    return text;
  }
  const parts = text.split(/(\s+)/);
  const words = [];
  parts.forEach((part, index) => {
    if (/\S/.test(part)) {
      words.push(index);
    }
  });

  let capitaliseNext = atStart;
  words.forEach((index, n) => {
    const isLast = atEnd && n === words.length - 1;
    parts[index] = caseWord(parts[index], capitaliseNext || isLast);
    capitaliseNext = /[:\u2013\u2014-]$/.test(parts[index]);
  });
  return parts.join("");
}

/**
 * Whether a whole title is a question (left as written).
 * @param {string} text
 */
export function isQuestion(text) {
  return /\?\s*$/.test(text);
}
