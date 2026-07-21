"use client"

import { useState } from "react"

type ExperienceEntry = {
  company: string
  location: string
  role: string
  dates: string
  summary: string
  bullets: { label: string; text: string }[]
}

type EducationEntry = {
  school: string
  location: string
  degree?: string
  dates: string
  note?: string
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Lightwood Partners, Boutique Investment Bank",
    location: "Seoul, Republic of Korea",
    role: "Research Analyst",
    dates: "Dec 2024 – July 2025",
    summary:
      "Sourced 5+ buy-side M&A targets, structured 10+ venture debt facilities, and published 2 FN Guide equity research reports, serving clients across 3 sectors (Consumer Goods, Healthcare, TMT). Under senior supervision, conducted market research utilizing web scraping techniques and Excel modeling to profile target companies' business models. Independently designed Lightwood Partners' website, saving 100% in development costs.",
    bullets: [
      {
        label: "Buy-side M&A Pitchbook",
        text: "Sourced 5+ acquisition targets for a client seeking KRW 50B+ buyout by contacting VP-level sell-side advisors for the creation of a buy-side M&A pitchbook",
      },
      {
        label: "Strategic Capital Advisory",
        text: "Identified 10+ venture debt providers and researched factoring options (i.e., accounts receivable factoring) for a startup seeking KRW 2B funding",
      },
      {
        label: "Vendor Due Diligence",
        text: "Attended 3 Venture Capital networking events to source investors, while creating the Confidential Information Memorandum for a KRW 15B+ company",
      },
      {
        label: "Equity Research",
        text: "Published 2 FN Guide pharmaceutical equity research reports, which earned over 4+ media coverage",
      },
    ],
  },
  {
    company: "Financial Academic Association FCB",
    location: "Seoul, Republic of Korea",
    role: "Academic Analyst",
    dates: "Aug 2024 – Sep 2024",
    summary:
      "Developed KRW 1.1T+ M&A strategy for Eugene Corporation's acquisition of Sampyo Cement, finalizing it with the presentation of Confidential Information Memorandum.",
    bullets: [
      {
        label: "Financial Modeling",
        text: "Conducted full research cycle analyzing company fundamentals (Company Profile, Financial Statements, Trading Comparables, Transaction Comparables) and industry dynamics (Industry Analysis, Macroeconomic Factors, Commodity Prices), building layered financial models (Discounted Cash Flow, Internal Rate of Return) to produce football field visualization for the buy-side Information Memorandum",
      },
      {
        label: "Certificate of Completion",
        text: "FCB IB Analyst (Sep 2024)",
      },
    ],
  },
  {
    company: "Korean Energy Institute of Research (KIER)",
    location: "Daejeon, Republic of Korea",
    role: "Summer Data Analyst at Platform Research Department",
    dates: "Jun 2020 – Aug 2020",
    summary:
      "Conducted data analysis and NLP research for government energy projects. Identified market opportunity for urban-optimized solar panels in Korea's high-density areas.",
    bullets: [
      {
        label: "Solar Irradiance Data Analysis",
        text: "Analyzed 10,000+ datapoints using statistical and spatial methods (univariate/bivariate EDA, GIS validation); validated hypothesis that south-facing urban buildings receive 60% more diffuse vs. direct irradiance, identifying market opportunities for urban-optimized solar panels",
      },
      {
        label: "Academic Research Trend Analysis",
        text: "Built NLP pipeline implementing LDA topic modeling on 500+ papers; created PCA-based visualization maps achieving 0% hallucination rate vs. LLM approaches",
      },
    ],
  },
]

const EDUCATION: EducationEntry[] = [
  {
    school: "Ewha Womans University",
    location: "Seoul, Republic of Korea",
    degree: "Bachelor's Degree in Economics",
    dates: "Mar 2022 – Aug 2025",
    note: "Relevant Coursework: Corporate Finance, Microeconomics, Macroeconomics, Regression Analysis",
  },
  {
    school: "Chungnam National University (Dual Degree)",
    location: "Daejeon, Republic of Korea",
    degree: "Bachelor's Degree in Software Engineering and English Language & Literature",
    dates: "Mar 2017 – Feb 2021",
    note: "Awarded academic scholarship, 4-year",
  },
  {
    school: "Exchange Student at Technical University Berlin",
    location: "Berlin, Germany",
    dates: "Dec 2019 – Jan 2020",
  },
  {
    school: "Exchange Student at Stony Brook University",
    location: "New York, USA",
    dates: "Jul 2019 – Aug 2019",
  },
]

function ExperienceItem({ item, defaultOpen = false }: { item: ExperienceEntry; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-black/[0.06] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full text-left py-6 flex flex-col gap-2 cursor-pointer"
      >
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
          <div>
            <div className="text-[11px] tracking-widest uppercase text-black/35">
              {item.company} · {item.location}
            </div>
            <div className="text-lg md:text-xl font-light mt-1 flex items-center gap-2">
              {item.role}
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className={`text-black/30 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>
          <div className="text-xs text-black/35 whitespace-nowrap">{item.dates}</div>
        </div>
        <p className="text-sm text-black/45 leading-relaxed max-w-2xl">{item.summary}</p>
      </button>

      <div
        className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <ul className="pb-6 space-y-3 max-w-2xl">
            {item.bullets.map((b) => (
              <li
                key={b.label}
                className="text-sm text-black/45 leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:w-1 before:h-1 before:rounded-full before:bg-black/25"
              >
                <span className="text-black/70 font-medium">({b.label})</span> {b.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export function Resume() {
  return (
    <div
      className="rounded-2xl border border-black/[0.07] bg-white/50 overflow-hidden"
      style={{ backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
    >
      {/* Header */}
      <div className="px-6 sm:px-10 pt-10 pb-8 border-b border-black/[0.06]">
        <h3 className="text-2xl md:text-3xl font-light tracking-tight">Jieun Son</h3>
        <p className="text-sm text-black/45 mt-2 leading-relaxed">
          Seoul, Republic of Korea &nbsp;·&nbsp; (+82) 10-2705-4193 &nbsp;·&nbsp; jayeson.work@gmail.com &nbsp;·&nbsp; LinkedIn Profile
        </p>
      </div>

      {/* Experience */}
      <div className="px-6 sm:px-10">
        <div className="text-[11px] tracking-widest uppercase text-black/35 pt-8 pb-1">Experience</div>
        {EXPERIENCE.map((item, i) => (
          <ExperienceItem key={item.company} item={item} defaultOpen={i === 0} />
        ))}
      </div>

      {/* Education */}
      <div className="px-6 sm:px-10">
        <div className="text-[11px] tracking-widest uppercase text-black/35 pt-8 pb-1 border-t border-black/[0.06] mt-2">
          Education
        </div>
        <div className="divide-y divide-black/[0.06]">
          {EDUCATION.map((ed) => (
            <div key={ed.school} className="py-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div>
                <div className="text-[11px] tracking-widest uppercase text-black/35">{ed.location}</div>
                <div className="text-base font-light mt-0.5">{ed.school}</div>
                {ed.degree && <div className="text-sm text-black/45 mt-0.5">{ed.degree}</div>}
                {ed.note && <div className="text-xs text-black/40 mt-1">{ed.note}</div>}
              </div>
              <div className="text-xs text-black/35 whitespace-nowrap">{ed.dates}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="px-6 sm:px-10 pb-10">
        <div className="text-[11px] tracking-widest uppercase text-black/35 pt-8 pb-4 border-t border-black/[0.06] mt-2">
          Skills
        </div>
        <div className="space-y-2 text-sm text-black/45 leading-relaxed">
          <p>
            <span className="text-black/70 font-medium">Languages:</span> Korean (Native), English (Fluent, Lived
            in London, UK for 5+ Years)
          </p>
          <p>
            <span className="text-black/70 font-medium">Skills:</span> Microsoft Office Suites (Word, Excel,
            PowerPoint), Python, Matplotlib, UX/UI, AI Prompting
          </p>
        </div>
      </div>
    </div>
  )
}
