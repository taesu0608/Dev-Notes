import { QuartzComponent } from "./types"
import { FullSlug, resolveRelative } from "../util/path"

const destinations = [
  { slug: "index", label: "글" },
  { slug: "topics", label: "주제" },
] as const

export const BlogNav: QuartzComponent = ({ fileData, cfg }) => (
  <nav class="blog-nav" aria-label="주 메뉴">
    <a class="blog-brand" href={resolveRelative(fileData.slug!, "index" as FullSlug)}>
      {cfg.pageTitle}
    </a>
    <ul>
      {destinations.map(({ slug, label }) => (
        <li key={slug}>
          <a
            href={resolveRelative(fileData.slug!, slug as FullSlug)}
            aria-current={fileData.slug === slug ? "page" : undefined}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  </nav>
)

export const TopicIndex: QuartzComponent = ({ allFiles, fileData }) => {
  const current = fileData.slug!
  const folders = new Map<string, number>()
  const standalone = []

  for (const page of allFiles) {
    if (!page.slug || page.slug === "projects" || destinations.some(({ slug }) => slug === page.slug)) {
      continue
    }
    const [folder, ...segments] = page.slug.split("/")
    if (segments.length > 0) {
      folders.set(folder, (folders.get(folder) ?? 0) + 1)
    } else {
      standalone.push({ slug: page.slug, title: page.frontmatter?.title ?? page.slug })
    }
  }

  return (
    <>
      <ul class="blog-topics">
        {[...folders.entries()]
          .sort(([a], [b]) => a.localeCompare(b, "ko"))
          .map(([folder, count]) => (
            <li key={folder}>
              <a href={resolveRelative(current, `${folder}/index` as FullSlug)}>
                {folder.replaceAll("-", " ")}
                <span>{count}개 글</span>
              </a>
            </li>
          ))}
      </ul>
      {standalone.length > 0 && (
        <section>
          <h2>기타 글</h2>
          <ul>
            {standalone
              .sort((a, b) => a.title.localeCompare(b.title, "ko"))
              .map(({ slug, title }) => (
                <li key={slug}>
                  <a href={resolveRelative(current, slug)}>{title}</a>
                </li>
              ))}
          </ul>
        </section>
      )}
    </>
  )
}
