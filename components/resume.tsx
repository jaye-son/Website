"use client"

import { useState } from "react"
import { ChevronRight } from "lucide-react"
import { SectionLabel } from "@/components/section-label"
import { PRIMARY, FOREGROUND, MUTED_FG, FONT_HEAD, FONT_MONO, ORG_URLS } from "@/components/theme"

type ExperienceEntry = {
  org: string
  orgSub: string
  role: string
  period: string
  location: string
  summary: string
  bullets: { tag: string; text: string }[]
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    org: "Lightwood Partners",
    orgSub: "Boutique Investment Bank",
    role: "Research Analyst",
    period: "Dec 2024 – Jul 2025",
    location: "Seoul, Republic of Korea",
    summary:
      "Sourced 5+ buy-side M&A targets, structured 10+ venture debt facilities, and published 2 FN Guide equity research reports across Consumer Goods, Healthcare, and TMT sectors.",
    bullets: [
      { tag: "Buy-side M&A Pitchbook", text: "Sourced 5+ acquisition targets for a client seeking KRW 50B+ buyout by contacting VP-level sell-side advisors for the creation of a buy-side M&A pitchbook." },
      { tag: "Strategic Capital Advisory", text: "Identified 10+ venture debt providers and researched factoring options for a startup seeking KRW 2B funding." },
      { tag: "Vendor Due Diligence", text: "Attended 3 VC networking events to source investors while creating the Confidential Information Memorandum for a KRW 15B+ company." },
      { tag: "Equity Research", text: "Published 2 FN Guide pharmaceutical equity research reports, earning 4+ media coverage." },
    ],
  },
  {
    org: "Financial Academic Association FCB",
    orgSub: "",
    role: "Academic Analyst",
    period: "Aug 2024 – Sep 2024",
    location: "Seoul, Republic of Korea",
    summary:
      "Developed KRW 1.1T+ M&A strategy for Eugene Corporation's acquisition of Sampyo Cement, finalizing with a Confidential Information Memorandum.",
    bullets: [
      { tag: "Financial Modeling", text: "Conducted full research cycle on company fundamentals and industry dynamics, building layered financial models (DCF, IRR) to produce football field visualizations for the buy-side IM." },
      { tag: "Certificate", text: "FCB IB Analyst — Certificate of Completion (Sep 2024)." },
    ],
  },
  {
    org: "Korean Energy Institute of Research (KIER)",
    orgSub: "Platform Research Department",
    role: "Summer Data Analyst",
    period: "Jun 2020 – Aug 2020",
    location: "Daejeon, Republic of Korea",
    summary:
      "Conducted data analysis and NLP research for government energy projects. Identified market opportunity for urban-optimized solar panels in Korea's high-density areas.",
    bullets: [
      { tag: "Solar Irradiance Analysis", text: "Analyzed 10,000+ data points using statistical and spatial methods (EDA, GIS validation); validated that south-facing urban buildings receive 60% more diffuse vs. direct irradiance." },
      { tag: "Academic Trend Analysis", text: "Built NLP pipeline implementing LDA topic modeling on 500+ papers; created PCA-based visualization maps achieving 0% hallucination rate vs. LLM approaches." },
    ],
  },
]

const EDUCATION = [
  { school: "Ewha Womans University", degree: "Bachelor's Degree in Economics", period: "Mar 2022 – Aug 2025", location: "Seoul, Republic of Korea", note: "Relevant Coursework: Corporate Finance, Microeconomics, Macroeconomics, Regression Analysis" },
  { school: "Chungnam National University", degree: "Bachelor's Degree in Software Engineering & English Language and Literature", period: "Mar 2017 – Feb 2021", location: "Daejeon, Republic of Korea", note: "Awarded 4-year academic scholarship" },
  { school: "Technical University Berlin", degree: "Exchange Student", period: "Dec 2019 – Jan 2020", location: "Berlin, Germany", note: "" },
  { school: "Stony Brook University", degree: "Exchange Student", period: "Jul 2019 – Aug 2019", location: "New York, USA", note: "" },
]

const SKILLS_DATA = [
  { cat: "Finance", items: ["Equity Research", "DCF", "Vendor Due Diligence"] },
  { cat: "Programming", items: ["Python", "Excel VBA", "Pandas", "Matplotlib", "R", "Google Colab", "SQL", "BeautifulSoup"] },
  { cat: "Tools", items: ["Microsoft Office Suite", "UX / UI Design", "Web Scraping", "NLP / LDA", "GIS Analysis", "AI Prompting"] },
  { cat: "Languages", items: ["Korean (Native)", "English (Fluent — 5+ yrs London)"] },
]

function ExperienceRow({ exp, defaultOpen }: { exp: ExperienceEntry; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-5 flex items-start gap-4 hover:bg-[#EEF5FB]/40 transition-colors group"
      >
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2 mb-0.5">
            <span className="text-sm font-semibold" style={{ color: FOREGROUND, fontFamily: FONT_HEAD }}>{exp.role}</span>
            <span className="text-xs" style={{ color: MUTED_FG }}>—</span>
            <a
              href={ORG_URLS[exp.org]}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-sm font-medium hover:underline underline-offset-2"
              style={{ color: PRIMARY }}
            >
              {exp.org}
            </a>
            {exp.orgSub && <span className="text-xs" style={{ color: MUTED_FG }}>({exp.orgSub})</span>}
          </div>
          <div className="flex flex-wrap gap-3 text-xs" style={{ color: MUTED_FG, fontFamily: FONT_MONO }}>
            <span>{exp.period}</span>
            <span style={{ color: "rgba(0,108,180,0.14)" }}>·</span>
            <span>{exp.location}</span>
          </div>
        </div>
        <ChevronRight
          size={15}
          className={`mt-1 flex-shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`}
          style={{ color: open ? PRIMARY : MUTED_FG }}
        />
      </button>
      {open && (
        <div className="px-6 pb-6 border-t" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
          <p className="text-sm mt-4 mb-4 leading-relaxed max-w-2xl" style={{ color: MUTED_FG }}>{exp.summary}</p>
          <ul className="space-y-2.5">
            {exp.bullets.map((b) => (
              <li key={b.tag} className="flex gap-3 text-sm leading-relaxed" style={{ color: MUTED_FG }}>
                <ChevronRight size={13} className="flex-shrink-0 mt-0.5" style={{ color: PRIMARY }} />
                <span>
                  <strong className="font-medium" style={{ color: FOREGROUND }}>({b.tag})</strong> {b.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export function Resume() {
  return (
    <div>
      {/* Experience */}
      <SectionLabel>Experience</SectionLabel>
      <div className="mt-5 border divide-y" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
        {EXPERIENCE.map((exp, i) => (
          <ExperienceRow key={exp.org} exp={exp} defaultOpen={i === 0} />
        ))}
      </div>

      {/* Education */}
      <div className="mt-14">
        <SectionLabel>Education</SectionLabel>
        <div className="mt-5 border divide-y" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
          {EDUCATION.map((ed) => (
            <div key={ed.school} className="grid md:grid-cols-[1fr_auto] gap-4 px-6 py-5 items-start hover:bg-[#EEF5FB]/40 transition-colors">
              <div>
                <a
                  href={ORG_URLS[ed.school]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold hover:underline underline-offset-2"
                  style={{ color: PRIMARY, fontFamily: FONT_HEAD }}
                >
                  {ed.school}
                </a>
                <div className="text-sm mt-0.5" style={{ color: MUTED_FG }}>{ed.degree}</div>
                {ed.note && <div className="text-xs mt-1.5" style={{ color: MUTED_FG, fontFamily: FONT_MONO }}>{ed.note}</div>}
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-xs font-medium" style={{ color: PRIMARY, fontFamily: FONT_MONO }}>{ed.period}</div>
                <div className="text-xs mt-0.5" style={{ color: MUTED_FG, fontFamily: FONT_MONO }}>{ed.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="mt-14">
        <SectionLabel>Skills</SectionLabel>
        <div className="mt-5 grid md:grid-cols-2 gap-px border" style={{ borderColor: "rgba(0,108,180,0.14)", backgroundColor: "rgba(0,108,180,0.14)" }}>
          {SKILLS_DATA.map((group) => (
            <div key={group.cat} className="bg-white p-6">
              <div className="text-[10px] tracking-[0.18em] uppercase font-semibold mb-3" style={{ color: PRIMARY, fontFamily: FONT_MONO }}>
                {group.cat}
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 text-xs border bg-[#E3F0FA] hover:border-[#006CB4] hover:text-[#006CB4] transition-colors cursor-default"
                    style={{ borderColor: "rgba(0,108,180,0.14)", color: FOREGROUND, fontFamily: FONT_MONO }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
