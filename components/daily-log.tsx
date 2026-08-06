import { BookOpen, ArrowRight, Github, Tag, ExternalLink } from "lucide-react"
import { PRIMARY, FOREGROUND, MUTED_FG, ACCENT, FONT_MONO, REPO_URL } from "@/components/theme"

const BLOG_POSTS: { date: string; title: string; tags: string[] }[] = []

export function DailyLog() {
  return (
    <div>
      <p className="text-sm mt-1 mb-6 max-w-2xl" style={{ color: MUTED_FG }}>
        What I worked on, what I&apos;d do differently.
      </p>

      <div className="flex items-start justify-end mb-6">
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-xs border px-3 py-1.5 hover:text-white transition-colors"
          style={{ color: PRIMARY, borderColor: PRIMARY, fontFamily: FONT_MONO }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = PRIMARY)}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
        >
          <BookOpen size={12} />
          All posts on GitHub
        </a>
      </div>

      <div
        className="flex items-center gap-3 px-4 py-3 bg-[#E3F0FA] border text-xs mb-6"
        style={{ borderColor: "rgba(0,108,180,0.14)", color: MUTED_FG, fontFamily: FONT_MONO }}
      >
        <span className="font-semibold flex items-center gap-1.5" style={{ color: FOREGROUND }}>
          <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: ACCENT }} />
          Notion
        </span>
        <ArrowRight size={11} />
        <span className="font-semibold flex items-center gap-1.5" style={{ color: FOREGROUND }}>
          <Github size={11} />
          GitHub
        </span>
        <span className="ml-2">— Written in Notion. A GitHub Action commits each entry to the repo as Markdown.</span>
      </div>

      <div className="border divide-y" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
        {BLOG_POSTS.length === 0 && (
          <div className="px-6 py-10 text-center text-sm" style={{ color: MUTED_FG }}>
            No entries yet.
          </div>
        )}
        {BLOG_POSTS.map((post) => (
          <a
            key={post.date}
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-5 px-6 py-5 hover:bg-[#EEF5FB]/50 transition-colors group"
          >
            <div className="text-xs whitespace-nowrap mt-0.5 w-20 flex-shrink-0" style={{ color: MUTED_FG, fontFamily: FONT_MONO }}>
              {post.date}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium leading-snug mb-2 transition-colors group-hover:text-[#006CB4]" style={{ color: FOREGROUND }}>
                {post.title}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 bg-[#E3F0FA] border"
                    style={{ color: MUTED_FG, borderColor: "rgba(0,108,180,0.14)", fontFamily: FONT_MONO }}
                  >
                    <Tag size={8} />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <ExternalLink size={13} className="flex-shrink-0 mt-0.5 transition-colors group-hover:text-[#006CB4]" style={{ color: MUTED_FG }} />
          </a>
        ))}
      </div>
    </div>
  )
}
