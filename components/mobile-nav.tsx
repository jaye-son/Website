"use client"

import { useState, useEffect } from "react"
import { PRIMARY, FONT_MONO, FONT_HEAD, GITHUB_URL } from "@/components/theme"

const NAV_ITEMS = [
  { label: "About Me",  id: "about" },
  { label: "Resume",    id: "resume" },
  { label: "Portfolio", id: "portfolio" },
  { label: "Blog",      id: "blog" },
  { label: "Contact",   id: "contact" },
]

function GitHubIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.27 7.78 10.77.57.1.78-.25.78-.55v-1.94c-3.16.69-3.83-1.36-3.83-1.36-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.14 1.16a10.9 10.9 0 0 1 5.72 0c2.18-1.47 3.14-1.16 3.14-1.16.62 1.57.23 2.73.11 3.02.73.79 1.17 1.8 1.17 3.04 0 4.35-2.65 5.31-5.18 5.59.41.35.77 1.04.77 2.1v3.11c0 .3.21.66.79.55 4.51-1.5 7.77-5.76 7.77-10.77C23.02 5.24 18.27.5 12 .5Z" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12m0 0-4-4m4 4 4-4M4 20h16" />
    </svg>
  )
}

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("about")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { rootMargin: "-38% 0px -55% 0px" },
    )
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const close = () => setOpen(false)
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    close()
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        scrolled ? "backdrop-blur border-b shadow-sm" : "border-b"
      }`}
      style={{ borderColor: "rgba(0,108,180,0.14)" }}
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-base tracking-tight font-black"
          style={{ color: PRIMARY, fontFamily: FONT_HEAD }}
        >
          Jieun Son
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-xs tracking-[0.1em] uppercase font-medium transition-colors duration-150 pb-0.5"
              style={{
                fontFamily: FONT_MONO,
                color: activeSection === id ? PRIMARY : "#4A6B82",
                borderBottom: activeSection === id ? `1px solid ${PRIMARY}` : "1px solid transparent",
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-1.5 text-xs transition-colors"
            style={{ fontFamily: FONT_MONO, color: "#4A6B82" }}
          >
            <GitHubIcon />
            GitHub
          </a>

          <a
            href="/resume.pdf"
            download
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white px-3.5 py-2 hover:brightness-110 transition-all"
            style={{ backgroundColor: PRIMARY, fontFamily: FONT_MONO }}
          >
            <DownloadIcon />
            Resume
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px]"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="block h-px bg-[#0A2540] transition-all duration-300 origin-center" style={{ width: "18px", transform: open ? "translateY(6px) rotate(45deg)" : "none" }} />
            <span className="block h-px bg-[#0A2540] transition-all duration-300" style={{ width: "18px", opacity: open ? 0 : 1, transform: open ? "scaleX(0)" : "none" }} />
            <span className="block h-px bg-[#0A2540] transition-all duration-300 origin-center" style={{ width: "18px", transform: open ? "translateY(-6px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
      </div>

      <div
        className="md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t"
        style={{ maxHeight: open ? "420px" : "0px", opacity: open ? 1 : 0, borderColor: "rgba(0,108,180,0.14)" }}
      >
        <div className="px-4 py-2 flex flex-col">
          {NAV_ITEMS.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-left px-2 py-3 text-sm transition-colors tracking-wide"
              style={{ color: activeSection === id ? PRIMARY : "#4A6B82" }}
            >
              {label}
            </button>
          ))}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="px-2 py-3 text-sm transition-colors tracking-wide inline-flex items-center gap-1.5"
            style={{ color: "#4A6B82" }}
          >
            <GitHubIcon />
            GitHub
          </a>
          <a
            href="/resume.pdf"
            download
            onClick={close}
            className="mt-2 mb-2 inline-flex items-center justify-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-white px-4 py-2.5"
            style={{ backgroundColor: PRIMARY, fontFamily: FONT_MONO }}
          >
            <DownloadIcon />
            Download Resume
          </a>
        </div>
      </div>
    </header>
  )
}
