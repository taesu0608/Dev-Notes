import { QuartzComponent } from "./types"
import { FullSlug, resolveRelative } from "../util/path"

export const BlogNav: QuartzComponent = ({ fileData, cfg }) => (
  <nav class="blog-nav" aria-label="블로그 홈">
    <a
      class="blog-brand"
      href={resolveRelative(fileData.slug!, "index" as FullSlug)}
      aria-current={fileData.slug === "index" ? "page" : undefined}
    >
      {cfg.pageTitle}
    </a>
  </nav>
)
