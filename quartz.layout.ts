import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { BlogNav, TopicIndex } from "./quartz/components/BlogNavigation"

const articlesOnly = (slug: string | undefined) =>
  Boolean(slug && slug !== "index" && slug !== "topics" && slug !== "projects")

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
  left: [],
  right: [],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle()],
  left: [],
  right: [],
}

sharedPageComponents.afterBody = [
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
  Component.ConditionalRender({
    component: TopicIndex,
    condition: (page) => page.fileData.slug === "topics",
  }),
]
