import { ExternalLink } from "lucide-react"
import { PRIMARY, FOREGROUND, MUTED_FG, FONT_HEAD, FONT_MONO } from "@/components/theme"

/**
 * Portfolio PDFs shown inline on the site (scroll to view, not a download).
 *
 * How to replace / add a portfolio PDF:
 *   1. Put the new PDF in `public/` — e.g. `public/new-portfolio.pdf`
 *      (the file name in `public/` becomes the URL path, e.g. `/new-portfolio.pdf`).
 *   2. Edit ONE entry in `PORTFOLIO_DOCS` below: change `file` and `title`
 *      (and `description` if needed). Nothing else needs changing.
 *   3. To add another PDF, add another entry to the list — it renders
 *      below the previous one, in the same scrollable viewer style.
 *   4. Commit to `main` — Vercel deploys automatically.
 */
const PORTFOLIO_DOCS = [
  {
    id: "sample-cim",
    title: "Sample CIM — Project Cement",
    subtitle: "M&A Pitchbook | Acquisition of Sampyo Cement Corp.",
    file: "/sample-cim.pdf",
    description:
      "Financial Academic Association FCB · August 2024 · 46 pages. Sample work shown on the site as an inline PDF — scroll to read it.",
  },
]

export function PortfolioPdf() {
  return (
    <div className="space-y-12">
      <p className="text-sm mt-1 mb-6 max-w-2xl" style={{ color: MUTED_FG }}>
        Scroll down to read the full document inline. Each PDF below is shown
        in the same viewer — to swap it, replace the file in `public/` and
        update one entry in `PORTFOLIO_DOCS`.
      </p>

      {PORTFOLIO_DOCS.map((doc) => (
        <article key={doc.id}>
          <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
            <div>
              <h3
                className="text-lg font-semibold leading-tight"
                style={{ color: FOREGROUND, fontFamily: FONT_HEAD }}
              >
                {doc.title}
              </h3>
              <p
                className="text-xs mt-1"
                style={{ color: MUTED_FG, fontFamily: FONT_MONO }}
              >
                {doc.subtitle}
              </p>
            </div>
            <a
              href={doc.file}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs hover:underline shrink-0"
              style={{ color: PRIMARY, fontFamily: FONT_MONO }}
            >
              Open in new tab <ExternalLink size={11} />
            </a>
          </div>

          <p className="text-sm leading-relaxed mb-4 max-w-2xl" style={{ color: MUTED_FG }}>
            {doc.description}
          </p>

          <div
            className="border bg-white overflow-hidden"
            style={{ borderColor: "rgba(0,108,180,0.14)" }}
          >
            <iframe
              src={doc.file}
              title={doc.title}
              className="w-full block"
              style={{ height: "80vh", minHeight: "560px", border: 0 }}
              loading="lazy"
            />
          </div>
        </article>
      ))}
    </div>
  )
}
