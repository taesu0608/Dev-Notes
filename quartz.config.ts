import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */


/**
 * Quartz 4 Configuration
 */

const config: QuartzConfig = {
  configuration: {
    pageTitle: "Dev Notes",
    pageTitleSuffix: " | Backend & Infra",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "ko-KR",
    baseUrl: "taesu0608.github.io/Dev-Notes",
    ignorePatterns: [
      "**/[tT][oO][dD][oO]*",
      "private",
      "templates",
      ".obsidian",
      ".trash",
      "1. Daily",
      "2. Weekly",
      "3. Monthly",
      "4. Yearly",
    ],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "IBM Plex Sans KR",
        body: "IBM Plex Sans KR",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#fdfdfd",
          lightgray: "#dedede",
          gray: "#636363",
          darkgray: "#343434",
          dark: "#222222",
          secondary: "#006cac",
          tertiary: "#004c7b",
          highlight: "rgba(0, 108, 172, 0.08)",
          textHighlight: "#93c5fd66",
        },
        darkMode: {
          light: "#212737",
          lightgray: "#434c61",
          gray: "#aab4c6",
          darkgray: "#e4e7ed",
          dark: "#f4f5f8",
          secondary: "#ffb86c",
          tertiary: "#ffd0a0",
          highlight: "rgba(255, 184, 108, 0.1)",
          textHighlight: "#60a5fa55",
        },
      },
    },
  },

  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({
        enableInHtmlEmbed: false,
      }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents({ collapseByDefault: true }),
      Plugin.CrawlLinks({
        markdownLinkResolution: "shortest",
      }),
      Plugin.Description(),
      Plugin.Latex({
        renderEngine: "katex",
      }),
    ],

    filters: [
      Plugin.RemoveDrafts(),
    ],

    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
