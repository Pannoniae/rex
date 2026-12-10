// Title-cases the headings of every Markdown/MDX page (see ../utils/title-case.mjs). The
// "On this page" list is built from these headings, so it follows. Inline code in a heading
// is never changed, and anchors stay the same (they are lowercase either way).
//
// A page can keep its headings as written with 'titleCaseHeadings: false' in its frontmatter
// (for headings that are names, like console commands).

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

/** @param {any} heading */
function caseHeading(heading) {
  const leaves = [];
  collectLeaves(heading, leaves);
  const fullText = leaves.map((leaf) => (typeof leaf.value === "string" ? leaf.value : "")).join("");
  if (isQuestion(fullText)) {
    return;
  }
  leaves.forEach((leaf, index) => {
    if (leaf.type === "text") {
      leaf.value = titleCase(leaf.value, { atStart: index === 0, atEnd: index === leaves.length - 1 });
    }
  });
}

/** @param {any} node */
function walk(node) {
  if (node.type === "heading") {
    caseHeading(node);
    return;
  }
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      walk(child);
    }
  }
}

export default function remarkTitleCase() {
  /** @param {any} tree @param {any} file */
  return (tree, file) => {
    if (file?.data?.astro?.frontmatter?.titleCaseHeadings === false) {
      return;
    }
    walk(tree);
  };
}
