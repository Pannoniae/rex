// Title-cases the headings of every Markdown/MDX page (see ../utils/title-case.mjs). The
// "On this page" list is built from these headings, so it follows. Inline code in a heading
// is never changed, and anchors stay the same (they are lowercase either way).
//
// A page can keep its headings as written with 'titleCaseHeadings: false' in its frontmatter
// (for headings that are names, like console commands).
//
// A Sätteri mdast plugin (Astro's Markdown processor): nodes are references into Sätteri's tree,
// so the text is changed through ctx.setField.

import { titleCase, isQuestion } from "../utils/title-case.mjs";

/** @param {any} node @param {any[]} out */
function collectLeaves(node, out) {
  if (Array.isArray(node.children) && node.children.length > 0) {
    for (const child of node.children) {
      collectLeaves(child, out);
    }
  }
  else {
    out.push(node);
  }
}

/**
 * Title-cases the text of an mdast heading.
 * @param {any} heading
 * @param {(leaf: any, value: string) => void} setValue writes a text node's new value
 * @returns {boolean} whether anything changed
 */
export function caseHeading(heading, setValue) {
  /** @type {any[]} */
  const leaves = [];
  collectLeaves(heading, leaves);
  const fullText = leaves.map((leaf) => (typeof leaf.value === "string" ? leaf.value : "")).join("");
  if (isQuestion(fullText)) {
    return false;
  }
  let changed = false;
  leaves.forEach((leaf, index) => {
    if (leaf.type === "text" && typeof leaf.value === "string") {
      const cased = titleCase(leaf.value, { atStart: index === 0, atEnd: index === leaves.length - 1 });
      if (cased !== leaf.value) {
        setValue(leaf, cased);
        changed = true;
      }
    }
  });
  return changed;
}

export const titleCaseHeadings = {
  name: "title-case-headings",
  /** @param {any} node @param {any} ctx */
  heading(node, ctx) {
    if (ctx?.data?.astro?.frontmatter?.titleCaseHeadings === false) {
      return;
    }
    // setProperty in Sätteri 0.10, renamed setField later
    const set = typeof ctx.setField === "function" ? ctx.setField : ctx.setProperty;
    caseHeading(node, (leaf, value) => set.call(ctx, leaf, "value", value));
  },
};
