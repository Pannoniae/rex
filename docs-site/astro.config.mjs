// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { satteri } from "@astrojs/markdown-satteri";
import { titleCaseHeadings } from "./src/plugins/title-case-headings.mjs";

const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const base = isGitHubPages ? "/rex" : undefined;
const site = isGitHubPages
  ? "https://pannoniae.github.io"
  : (process.env.CF_PAGES_URL ?? "http://localhost:4321");
/** @param {string} pathname */
const publicAsset = (pathname) => `${base ?? ""}${pathname}`;

// https://astro.build/config
export default defineConfig({
  site,
  base,
  // headings follow English title case (src/utils/title-case.mjs)
  markdown: {
    processor: satteri({ mdastPlugins: [titleCaseHeadings] }),
  },
  integrations: [
    starlight({
      title: "REX & M2EX Documentation",
      favicon: "/m2exrexicon.png",
      // page titles, sidebar labels and prev/next links follow it too
      routeMiddleware: "./src/routeData.ts",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/Pannoniae/rex",
        },
      ],
      head: [
        {
          tag: "script",
          attrs: { src: publicAsset("/theme-switcher.js") },
        },
      ],
      customCss: ["./src/styles/Medieval2.css"],
      sidebar: [
        {
          label: "Getting Started",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Installation", slug: "gettingstarted/installation" },
            { label: "Configuration", slug: "gettingstarted/configuration" },
            { label: "Running Mods", slug: "gettingstarted/running-mods" },
            {
              label: "Troubleshooting",
              slug: "gettingstarted/troubleshooting",
            },
            { label: "FAQs", slug: "gettingstarted/faqs" },
          ],
        },
        {
          label: "Game Mechanics",
          items: [{ autogenerate: { directory: "game-mechanics" } }],
        },
        {
          label: "For Modders",
          items: [
            {
              label: "Mount and animal variation",
              slug: "modders/mount_variation",
            },
            { label: "Soldier variation", slug: "modders/soldier_variation" },
            { label: "Wasteland regions", slug: "modders/wasteland_regions" },
            { label: "Mounts", slug: "modders/descr_mount" },
            { label: "Unit crowd spacing", slug: "modders/unit_crowd_spacing" },
            { label: "Battle water", slug: "modders/descr_water_ex" },
            { label: "Water effects", slug: "modders/water_effects" },
            { label: "HD terrain", slug: "modders/hd_terrain" },
            { label: "Campaign terrain", slug: "modders/campaign_terrain" },
            {
              label: "Toggles (descr_toggles_ex)",
              slug: "modders/descr_toggles_ex",
            },
            {
              label: "Rules and formats (descr_caps_ex)",
              slug: "modders/descr_caps_ex",
            },
            {
              label: "Battle settings (descr_ex)",
              slug: "modders/battle_settings",
            },
            {
              label: "Interface and sound settings (descr_ex)",
              slug: "modders/interface_settings",
            },
            {
              label: "Custom Battle Categories",
              slug: "modders/custom_battle_categories",
            },
            {
              label: "Ethnicities (descr_ethnicities_ex)",
              slug: "modders/descr_ethnicities_ex",
            },
            {
              label: "Colours (descr_colours_ex)",
              slug: "modders/descr_colours_ex",
            },
            {
              label: "Custom unit voice and ambient sounds",
              slug: "modders/custom_unit_sounds",
            },
            {
              label: "REX unit models in M2EX",
              slug: "modders/rex_models_to_m2ex",
            },
            {
              label: "PBR maps for models",
              slug: "modders/pbr_textures",
            },
            {
              label: "Battle and campaign models",
              slug: "modders/descr_model_battle",
            },
            {
              label: "Small mods (packs and items)",
              slug: "modders/small_mods",
            },
            {
              label: "Pip backgrounds",
              slug: "modders/pip_backgrounds",
            },
            {
              label: "Building Explorer",
              slug: "modders/building_explorer",
            },
            { label: "Pack file formats", slug: "modders/pack_formats" },
            {
              label: "Campaign",
              items: [
                {
                  label: "map_features.tga",
                  slug: "modders/campaign/map_features",
                },
                {
                  label: "descr_strat.txt",
                  slug: "modders/campaign/descr_strat",
                },
                {
                  label: "Campaign rules (descr_ex.txt)",
                  slug: "modders/campaign/campaign_rules",
                },
                {
                  label: "Frozen sea (map_frozen.tga)",
                  slug: "modders/campaign/frozen_sea",
                },
                {
                  label: "Religion affinity (M2EX)",
                  slug: "modders/campaign/religion_affinity",
                },
                {
                  label: "Senates (descr_senate_ex.txt)",
                  slug: "modders/campaign/descr_senate_ex",
                },
              ],
            },
            {
              label: "Scripting",
              items: [
                {
                  label: "Local and target",
                  slug: "modders/scripting/local_and_target",
                },
                { label: "Script plugins", slug: "modders/scripting/plugins" },
                {
                  label: "Interface shaders",
                  slug: "modders/scripting/shaders",
                },
                {
                  label: "Script reference",
                  slug: "modders/scripting/reference",
                },
              ],
            },
          ],
        },
        {
          label: "Example Mods",
          items: [
            { label: "Enhanced senate", slug: "example-mods/enhanced_senate" },
          ],
        },
      ],
    }),
  ],
});
