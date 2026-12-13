"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink } from "lucide-react"
import { PRIMARY, FOREGROUND, MUTED_FG, FONT_HEAD, FONT_MONO } from "@/components/theme"

/**
 * Portfolio PDFs shown inline on the site — rendered page by page with
 * pdf.js, so they scroll in place on desktop and mobile instead of
 * triggering a download (a plain <iframe> to a PDF downloads it on
 * mobile browsers).
 *
 * How to replace / add a portfolio PDF:
 *   1. Put the new PDF in `public/` — e.g. `public/new-portfolio.pdf`
 *      (the file name in `public/` becomes the URL path, e.g. `/new-portfolio.pdf`).
 *   2. Edit ONE entry in `PORTFOLIO_DOCS` below: change `file` and `title`
 *      (and `description` if needed). Nothing else needs changing.
 *   3. To add another PDF, add another entry to the list — it renders
 *      below the previous one, in the same inline viewer style.
 *   4. Commit to `main` — Vercel deploys automatically.
 */
const PORTFOLIO_DOCS = [
  {
    id: "sample-cim",
    title: "Sample CIM — Project Cement",
    subtitle: "M&A Pitchbook | Acquisition of Sampyo Cement Corp.",
    file: "/sample-cim.pdf",
    description:
      "Financial Academic Association FCB · August 2024 · 46 pages.",
  },
]

const PDFJS_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"
const PDFJS_WORKER_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"

function loadPdfJs(): Promise<any> {
  const w = window as any
  if (w.pdfjsLib) return Promise.resolve(w.pdfjsLib)
  return new Promise((resolve, reject) => {
    const script = document.createElement("script")
    script.src = PDFJS_URL
    script.onload = () => {
      const lib = (window as any).pdfjsLib
      if (!lib) return reject(new Error("pdf.js failed to load"))
      lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL
      resolve(lib)
    }
    script.onerror = () => reject(new Error("pdf.js failed to load"))
    document.head.appendChild(script)
  })
}

function PdfViewer({ doc }: { doc: (typeof PORTFOLIO_DOCS)[number] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const pdfRef = useRef<any>(null)
  const renderedRef = useRef<Set<number>>(new Set())
  const [numPages, setNumPages] = useState(0)
  const [failed, setFailed] = useState(false)

  // Load the PDF document once.
  useEffect(() => {
    let cancelled = false
    setNumPages(0)
    setFailed(false)
    renderedRef.current = new Set()
    loadPdfJs()
      .then((lib) => lib.getDocument(doc.file).promise)
      .then((pdf: any) => {
        if (cancelled) return
        pdfRef.current = pdf
        setNumPages(pdf.numPages)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [doc.file])

  // Render a page into its canvas when it is about to scroll into view,
  // so a 46-page document does not try to draw everything at once.
  useEffect(() => {
    if (!numPages) return
    const renderPage = async (pageNum: number) => {
      if (renderedRef.current.has(pageNum)) return
      const pdf = pdfRef.current
      const container = containerRef.current
      if (!pdf || !container) return
      const canvas = container.querySelector(
        `canvas[data-page="${pageNum}"]`
      ) as HTMLCanvasElement | null
      if (!canvas) return
      renderedRef.current.add(pageNum)
      try {
        const page = await pdf.getPage(pageNum)
        const viewport = page.getViewport({ scale: 1.5 })
        canvas.width = viewport.width
        canvas.height = viewport.height
        await page.render({
          canvasContext: canvas.getContext("2d"),
          viewport,
        }).promise
      } catch {
        renderedRef.current.delete(pageNum)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const pageNum = Number(
            (entry.target as HTMLElement).dataset.page
          )
          renderPage(pageNum)
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: "800px" }
    )
    containerRef.current
      ?.querySelectorAll("[data-page-wrap]")
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [numPages])

  if (failed) {
    return (
      <div
        className="border p-6 text-sm"
        style={{ borderColor: "rgba(0,108,180,0.14)", color: MUTED_FG }}
      >
        The document could not be shown inline here.{" "}
        <a
          href={doc.file}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
          style={{ color: PRIMARY }}
        >
          Open it in a new tab
        </a>
        .
      </div>
    )
  }

  return (
    <div ref={containerRef}>
      {numPages === 0 && (
        <div
          className="border p-10 text-center text-sm"
          style={{ borderColor: "rgba(0,108,180,0.14)", color: MUTED_FG }}
        >
          Loading document…
        </div>
      )}
      {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
        <div
          key={pageNum}
          data-page-wrap
          data-page={pageNum}
          className="mb-4 border bg-white overflow-hidden"
          style={{ borderColor: "rgba(0,108,180,0.14)" }}
        >
          <canvas
            data-page={pageNum}
            className="w-full block"
            style={{ aspectRatio: "780 / 540" }}
          />
        </div>
      ))}
    </div>
  )
}

export function PortfolioPdf() {
  return (
    <div className="space-y-12">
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

          <PdfViewer doc={doc} />
        </article>
      ))}
    </div>
  )
}
