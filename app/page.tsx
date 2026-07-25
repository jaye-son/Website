"use client"

import type { ReactNode } from "react"
import { MapPin, Mail, Linkedin, Github, ExternalLink, Eye, Users, RefreshCw } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"
import { Resume } from "@/components/resume"
import { PortfolioProjects } from "@/components/portfolio-projects"
import { DailyLog } from "@/components/daily-log"
import { SectionHeading, SectionLabel } from "@/components/section-label"
import { PRIMARY, FOREGROUND, MUTED_FG, FONT_HEAD, FONT_MONO, GITHUB_URL, LINKEDIN_URL, ORG_URLS, PANEL_BG } from "@/components/theme"

function OrgLink({ name }: { name: string }) {
  const href = ORG_URLS[name]
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold hover:underline underline-offset-2"
      style={{ color: PRIMARY }}
    >
      {name}
    </a>
  )
}

function InfoChip({ icon, text, href }: { icon: ReactNode; text: string; href?: string }) {
  const cls = "flex items-center gap-1.5 text-xs transition-colors hover:text-[#006CB4]"
  const inner = (
    <>
      <span style={{ color: PRIMARY }}>{icon}</span>
      {text}
    </>
  )
  if (href) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls} style={{ color: MUTED_FG }}>
        {inner}
      </a>
    )
  }
  return <span className={cls} style={{ color: MUTED_FG }}>{inner}</span>
}

const PRINCIPLES = [
  {
    icon: <Eye size={17} />,
    title: "Transparency",
    desc: "Data analysis keeps financial data traceable",
    image: "/images/focus-transparency.jpg",
  },
  {
    icon: <RefreshCw size={17} />,
    title: "Consistency",
    desc: "The same input always produces the same output",
    image: "/images/focus-consistency.jpg",
  },
  {
    icon: <Users size={17} />,
    title: "Collaboration",
    desc: "Workflows are built to be understood by people who can't code",
    image: "/images/focus-collaboration.jpg",
  },
]

export default function AgenticPage() {
  return (
    <div className="min-h-screen bg-white" style={{ color: FOREGROUND, fontFamily: "var(--font-inter), sans-serif" }}>
      <MobileNav />

      {/* ── About Me ── */}
      <section id="about">
        {/* Hero band */}
        <div className="pt-28">
          <div className="max-w-5xl mx-auto px-6 pb-14 sm:pb-16">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-px w-5" style={{ backgroundColor: PRIMARY }} />
              <span className="text-[10px] tracking-[0.22em] uppercase font-semibold" style={{ color: PRIMARY, fontFamily: FONT_MONO }}>
                Financial Automation · IB Operations
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-1 tracking-tight" style={{ fontFamily: FONT_HEAD, color: FOREGROUND }}>
              Automate Financial Data
            </h1>
            <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tight" style={{ fontFamily: FONT_HEAD, color: PRIMARY }}>
              without Hallucination.
            </h2>
          </div>
        </div>

        {/* About panel */}
        <div style={{ backgroundColor: PANEL_BG }}>
          <div className="max-w-5xl mx-auto px-6 py-14 sm:py-16">
            <div className="flex flex-col sm:flex-row gap-8">
              <img
                src="/images/profile.jpg"
                alt="Jieun Son"
                className="w-36 h-36 sm:w-40 sm:h-40 rounded-xl object-cover ring-4 ring-white shrink-0"
                style={{ boxShadow: "0 8px 24px rgba(10,37,64,0.18)" }}
              />
              <div className="flex flex-col justify-center space-y-3 max-w-2xl">
                <p className="text-sm leading-relaxed" style={{ color: MUTED_FG }}>
                  I hold a dual degree in <strong style={{ color: FOREGROUND }}>Software Engineering</strong> and{" "}
                  <strong style={{ color: FOREGROUND }}>Economics</strong>, and have worked across boutique
                  investment banking, government data research, and financial automation.
                </p>
                <p className="text-sm leading-relaxed" style={{ color: MUTED_FG }}>
                  At <OrgLink name="Lightwood Partners" /> I built M&amp;A pitchbooks and automated company profiling
                  via web scraping and Excel VBA. At <OrgLink name="KIER" /> I built an NLP pipeline that achieved{" "}
                  <strong style={{ color: FOREGROUND }}>0% hallucination rate</strong> vs. LLM approaches on academic
                  trend analysis.
                </p>
                <p className="text-sm leading-relaxed" style={{ color: MUTED_FG }}>
                  Since 2021 I have been building personal finance trackers — daily monitoring of VIX, FX rates, ETF
                  NAV discounts, and DCF models. Every workflow I have touched manually, I am now automating with{" "}
                  <strong style={{ color: FOREGROUND }}>deterministic Python</strong> — no generative inference in
                  the output path.
                </p>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
              <div className="text-[10px] tracking-[0.22em] uppercase font-semibold mb-5" style={{ color: PRIMARY, fontFamily: FONT_MONO }}>
                What I Focus On
              </div>
              <div className="grid sm:grid-cols-3 gap-px border" style={{ borderColor: "rgba(0,108,180,0.14)", backgroundColor: "rgba(0,108,180,0.14)" }}>
                {PRINCIPLES.map((p) => (
                  <div key={p.title} className="group relative bg-white p-5 overflow-hidden">
                    <div className="absolute top-0 right-0 h-full w-20 sm:w-24 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <img src={p.image} alt="" className="max-w-full max-h-full object-contain" />
                    </div>
                    <div className="relative z-10 pr-2">
                      <span style={{ color: PRIMARY }}>{p.icon}</span>
                      <div className="text-sm font-semibold mt-3 mb-1.5" style={{ color: FOREGROUND, fontFamily: FONT_HEAD }}>
                        {p.title}
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: MUTED_FG }}>{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t flex flex-wrap items-center gap-5" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
              <InfoChip icon={<MapPin size={11} />} text="Seoul, Republic of Korea" />
              <InfoChip icon={<Mail size={11} />} text="jayeson.work@gmail.com" href="mailto:jayeson.work@gmail.com" />
              <InfoChip icon={<Linkedin size={11} />} text="LinkedIn" href={LINKEDIN_URL} />
              <InfoChip icon={<Github size={11} />} text="GitHub" href={GITHUB_URL} />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px" style={{ backgroundColor: "rgba(0,108,180,0.14)" }} />
      </div>

      {/* ── Resume ── */}
      <section id="resume" className="py-20 max-w-5xl mx-auto px-6">
        <SectionHeading>Resume</SectionHeading>
        <div className="mt-10">
          <Resume />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px" style={{ backgroundColor: "rgba(0,108,180,0.14)" }} />
      </div>

      {/* ── Portfolio ── */}
      <section id="portfolio" className="py-20 max-w-5xl mx-auto px-6">
        <SectionHeading>Portfolio</SectionHeading>
        <div className="mt-1">
          <PortfolioProjects />
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px" style={{ backgroundColor: "rgba(0,108,180,0.14)" }} />
      </div>

      {/* ── Blog ── */}
      <section id="blog" className="py-20 max-w-5xl mx-auto px-6">
        <div className="flex items-start justify-between gap-4 flex-wrap mb-8">
          <SectionHeading>Daily Log</SectionHeading>
        </div>
        <DailyLog />
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-20" style={{ backgroundColor: FOREGROUND }}>
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-[2fr_1fr] gap-12 items-start">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-8 bg-white/30" />
              <span className="text-[10px] tracking-[0.22em] uppercase font-medium text-white/50" style={{ fontFamily: FONT_MONO }}>
                Open to Work
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-4 text-white" style={{ fontFamily: FONT_HEAD }}>
              IB Operations &amp; Financial
              <br />
              <span className="font-light text-white/60">Automation roles.</span>
            </h2>
            <p className="text-sm text-white/60 leading-relaxed max-w-md">
              Looking for roles in IB Operations, financial automation, or data engineering within financial
              services — where domain knowledge and Python skills combine to eliminate manual processes.
            </p>
          </div>

          <div className="space-y-2.5">
            {[
              { icon: <Mail size={13} />, label: "Email", value: "jayeson.work@gmail.com", href: "mailto:jayeson.work@gmail.com" },
              { icon: <Linkedin size={13} />, label: "LinkedIn", value: "LinkedIn Profile", href: LINKEDIN_URL },
              { icon: <Github size={13} />, label: "GitHub", value: "github.com/jaye-son", href: GITHUB_URL },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all group"
              >
                <span className="text-white/40 group-hover:text-white/70 transition-colors">{c.icon}</span>
                <div>
                  <div className="text-[10px] tracking-[0.12em] uppercase text-white/30 mb-0.5" style={{ fontFamily: FONT_MONO }}>
                    {c.label}
                  </div>
                  <div className="text-xs text-white/70 group-hover:text-white transition-colors" style={{ fontFamily: FONT_MONO }}>
                    {c.value}
                  </div>
                </div>
                <ExternalLink size={11} className="ml-auto text-white/20 group-hover:text-white/50 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t px-6 py-5 max-w-5xl mx-auto flex items-center justify-between" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
        <span className="text-xs" style={{ color: MUTED_FG, fontFamily: FONT_MONO }}>© 2025 Jieun Son</span>
        <span className="text-xs" style={{ color: MUTED_FG, fontFamily: FONT_MONO }}>Seoul · Financial Automation · IB Operations</span>
      </footer>
    </div>
  )
}
