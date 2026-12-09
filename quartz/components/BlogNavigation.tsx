import { QuartzComponent } from "./types"
import { FilePath, FullSlug, resolveRelative, slugifyFilePath } from "../util/path"

const concurrencyReadingOrder = [
  "Java/Library/Thread/스레드 (Thread).md",
  "Java/JMM/JMM (Java Memory Model).md",
  "Java/Keyword/volatile.md",
  "Java/Keyword/Synchronized.md",
].map((path) => slugifyFilePath(path as FilePath))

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

export const ArticleNavigation: QuartzComponent = ({ allFiles, fileData }) => {
  const current = fileData.slug
  if (!current?.includes("/") || current.endsWith("/index")) return null

  const directory = (slug: string) => slug.slice(0, slug.lastIndexOf("/"))
  const isConcurrencyArticle = concurrencyReadingOrder.includes(current)
  const siblings = allFiles
    .flatMap(({ slug, frontmatter }) =>
      slug &&
      !slug.endsWith("/index") &&
      (isConcurrencyArticle
        ? concurrencyReadingOrder.includes(slug)
        : directory(slug) === directory(current))
        ? [{ slug, title: frontmatter?.title ?? slug.split("/").at(-1)! }]
        : [],
    )
    .sort((a, b) =>
      isConcurrencyArticle
        ? concurrencyReadingOrder.indexOf(a.slug) - concurrencyReadingOrder.indexOf(b.slug)
        : a.title.localeCompare(b.title, "ko", { numeric: true }),
    )
  const index = siblings.findIndex(({ slug }) => slug === current)
  if (index < 0 || siblings.length < 2) return null

  const previous = siblings[index - 1]
  const next = siblings[index + 1]
  return (
    <nav class="article-navigation" aria-label="이전 글과 다음 글">
      {previous && (
        <a href={resolveRelative(current, previous.slug)} rel="prev">
          <span>이전 글</span>
          {previous.title}
        </a>
      )}
      {next && (
        <a href={resolveRelative(current, next.slug)} rel="next">
          <span>다음 글</span>
          {next.title}
        </a>
      )}
    </nav>
  )
}
