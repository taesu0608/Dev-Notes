import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { ArticleNavigation, BlogNav } from "./quartz/components/BlogNavigation"

const articlesOnly = (slug: string | undefined) =>
  Boolean(slug && slug !== "index" && slug !== "projects")

const articleExplorer = Component.Explorer({
  desktopCollapsible: false,
  title: "글 탐색",
  folderClickBehavior: "collapse",
  filterFn: (node) => node.slugSegment !== "tags" && node.slug !== "projects",
})

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [BlogNav, Component.Search(), Component.Darkmode()],
  afterBody: [],
  footer: Component.Footer({
    links: { GitHub: "https://github.com/taesu0608/Dev-Notes" },
  }),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ArticleTitle(),
    Component.ConditionalRender({
      component: Component.ContentMeta({ showDate: false }),
      condition: (page) => articlesOnly(page.fileData.slug),
    }),
    Component.ConditionalRender({
      component: Component.TableOfContents({ layout: "legacy" }),
      condition: (page) => articlesOnly(page.fileData.slug),
    }),
  ],
  left: [articleExplorer],
  right: [
    Component.ConditionalRender({
      component: Component.TableOfContents(),
      condition: (page) => articlesOnly(page.fileData.slug),
    }),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle()],
  left: [articleExplorer],
  right: [],
}

sharedPageComponents.afterBody = [
  Component.ConditionalRender({
    component: ArticleNavigation,
    condition: (page) => articlesOnly(page.fileData.slug),
  }),
  Component.ConditionalRender({
    component: Component.RecentNotes({
      title: "최근 글",
      limit: 8,
      showTags: false,
      showDate: false,
      showDescriptions: true,
      filter: (page) => articlesOnly(page.slug),
    }),
    condition: (page) => page.fileData.slug === "index",
  }),
]
