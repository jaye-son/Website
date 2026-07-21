"use client"

import { useState, type ReactNode } from "react"

type ExperienceEntry = {
  company: string
  location: string
  role: string
  dates: string
  summary: string
  bullets: { label: string; text: string; stat?: string }[]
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
        label: "Buyside Client",
        text: "Sourced 5+ acquisition targets for a client seeking KRW 50B+ buyout by contacting VP-level sell-side advisors for the creation of a buy-side M&A pitchbook",
        stat: "KRW 50B+",
      },
      {
        label: "Startup Client",
        text: "Identified 10+ venture debt providers and researched factoring options (i.e., accounts receivable factoring) for a startup seeking KRW 2B funding",
        stat: "KRW 20B+",
      },
      {
        label: "Buyside Client",
        text: "Attended 3 Venture Capital networking events to source investors, while creating the Confidential Information Memorandum for a KRW 15B+ company",
        stat: "KRW 15B+",
      },
      {
        label: "Media Coverage",
        text: "Published 2 FN Guide pharmaceutical equity research reports, which earned over 4+ media coverage",
        stat: "4+",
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
        label: "Company CIM",
        text: "Conducted full research cycle analyzing company fundamentals (Company Profile, Financial Statements, Trading Comparables, Transaction Comparables) and industry dynamics (Industry Analysis, Macroeconomic Factors, Commodity Prices), building layered financial models (Discounted Cash Flow, Internal Rate of Return) to produce football field visualization for the buy-side Information Memorandum",
        stat: "KRW 1.1T+",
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
        label: "Datapoints Data Analysis",
        text: "Analyzed 10,000+ datapoints using statistical and spatial methods (univariate/bivariate EDA, GIS validation); validated hypothesis that south-facing urban buildings receive 60% more diffuse vs. direct irradiance, identifying market opportunities for urban-optimized solar panels",
        stat: "10,000+",
      },
      {
        label: "Hallucination",
        text: "Built NLP pipeline implementing LDA topic modeling on 500+ papers; created PCA-based visualization maps achieving 0% hallucination rate vs. LLM approaches",
        stat: "0%",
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

function ContactLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http")
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1 text-black/60 underline decoration-black/20 underline-offset-2 hover:text-black hover:decoration-black/40 transition-colors"
    >
      {children}
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
        <path d="M7 17 17 7M9 7h8v8" />
      </svg>
    </a>
  )
}

function ExperienceItem({ item, defaultOpen = false }: { item: ExperienceEntry; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-black/[0.06] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full text-left py-6 flex items-start gap-4 cursor-pointer group -mx-3 px-3 rounded-md hover:bg-black/[0.02] transition-colors"
      >
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
            <div>
              <div className="text-[11px] tracking-widest uppercase text-black/35">
                {item.company} · {item.location}
              </div>
              <div className="text-lg md:text-xl font-light mt-1">{item.role}</div>
            </div>
            <div className="text-xs text-black/35 whitespace-nowrap">{item.dates}</div>
          </div>
          <p className="text-sm text-black/45 leading-relaxed max-w-2xl mt-2">{item.summary}</p>
        </div>

        <span
          aria-hidden="true"
          className="mt-1 inline-flex items-center justify-center w-7 h-7 rounded-full border border-black/10 text-black/45 group-hover:border-black/30 group-hover:text-black/80 transition-colors shrink-0"
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            className={`transition-transform duration-300 ${open ? "rotate-45" : ""}`}
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>

      <div
        className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <ul className="pb-6 divide-y divide-black/[0.05] max-w-2xl">
            {item.bullets.map((b, i) => (
              <li key={`${b.label}-${i}`} className="flex gap-4 sm:gap-5 py-3 first:pt-0">
                <div className="w-16 sm:w-20 shrink-0 pt-0.5">
                  <span className="text-xl sm:text-2xl font-light tabular-nums text-black/75">
                    {b.stat ?? "–"}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-black/70">{b.label}</div>
                  <p className="text-sm text-black/45 leading-relaxed mt-0.5">{b.text}</p>
                </div>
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
      className="rounded-md border border-black/[0.09] bg-white overflow-hidden font-serif"
      style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 12px 32px -12px rgba(0,0,0,0.10)" }}
    >
      {/* Header */}
      <div className="px-6 sm:px-10 pt-10 pb-8 border-b border-black/[0.06]">
        <h3 className="text-2xl md:text-3xl font-light tracking-tight">Jieun Son</h3>
        <p className="text-sm text-black/45 mt-2 leading-relaxed flex flex-wrap items-center gap-x-2">
          <span>Seoul, Republic of Korea</span>
          <span className="text-black/20">·</span>
          <ContactLink href="mailto:jayeson.work@gmail.com">jayeson.work@gmail.com</ContactLink>
          <span className="text-black/20">·</span>
          <ContactLink href="https://www.linkedin.com/in/jaye-son/">LinkedIn Profile</ContactLink>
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
