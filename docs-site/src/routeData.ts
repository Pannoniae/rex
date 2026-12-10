// Title-cases what Starlight builds outside the page body: the page title (and the <title> /
// og:title tags), the sidebar labels and the previous / next links. Headings inside pages are
// done by src/plugins/title-case-headings.mjs, and "On this page" follows them.
import { defineRouteMiddleware, type StarlightRouteData } from "@astrojs/starlight/route-data";
import { titleCase } from "./utils/title-case.mjs";

type SidebarEntry = StarlightRouteData["sidebar"][number];

function caseSidebar(entries: SidebarEntry[]) {
  for (const entry of entries) {
    entry.label = titleCase(entry.label);
    if (entry.type === "group") {
      caseSidebar(entry.entries);
    }
  }
}

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;

  const original = route.entry.data.title;
  const cased = titleCase(original);
  if (cased !== original) {
    route.entry.data.title = cased;
    for (const tag of route.head) {
      if (tag.tag === "title" && typeof tag.content === "string") {
        tag.content = tag.content.replace(original, cased);
      }
      const attrs = tag.attrs;
      if (tag.tag === "meta" && attrs && (attrs.property === "og:title" || attrs.name === "twitter:title") && typeof attrs.content === "string") {
        attrs.content = attrs.content.replace(original, cased);
      }
    }
  }

  caseSidebar(route.sidebar);
  if (route.pagination.prev) {
    route.pagination.prev.label = titleCase(route.pagination.prev.label);
  }
  if (route.pagination.next) {
    route.pagination.next.label = titleCase(route.pagination.next.label);
  }
});
