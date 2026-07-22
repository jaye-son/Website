import { AlertCircle, ArrowRight, Github, ExternalLink } from "lucide-react"
import { SectionLabel } from "@/components/section-label"
import { PRIMARY, FOREGROUND, MUTED_FG, ACCENT, FONT_HEAD, FONT_MONO, repoPath } from "@/components/theme"

const STEPS = [
  { num: "01", label: "Dummy Data", desc: "Realistic synthetic datasets built from scratch — modeled after actual workflows I performed at Lightwood Partners and KIER, but reconstructed without any proprietary data." },
  { num: "02", label: "Manual", desc: "Doing the work by hand in Excel, fully recorded. This becomes the auditable ground truth every automated version is verified against." },
  { num: "03", label: "Automation", desc: "Replicating the manual workflow in VBA or Python, step by step, recorded. Every decision and edge case is documented." },
  { num: "04", label: "Module", desc: "Packaged, reusable, and deployable. Runs deterministically — no LLM in the output path, so the result is always the same for the same input." },
]

type Project = { id: number; name: string; stack: string; status: string; path: string }

const IB_PROJECTS: Project[] = [
  { id: 1, name: "DCF Valuation", stack: "Excel → VBA", status: "Building", path: "IB_Automation/01_DCF_Valuation" },
  { id: 2, name: "Market Analysis", stack: "Excel → Python / Colab", status: "Building", path: "IB_Automation/02_Market_Analysis" },
  { id: 3, name: "Financial Tracker", stack: "Excel → VBA", status: "Building", path: "IB_Automation/03_Financial_Tracker" },
  { id: 4, name: "Meeting Brief", stack: "Manual → Python", status: "Building", path: "IB_Automation/04_Meeting_Brief" },
]

const OPS_PROJECTS: Project[] = [
  { id: 5, name: "Trade Reconciliation", stack: "Manual → Python", status: "Building", path: "Operations_Automation/05_Trade_Reconciliation" },
  { id: 6, name: "Trade Confirmation Matching", stack: "Manual → Python", status: "Building", path: "Operations_Automation/06_Trade_Confirmation_Matching" },
  { id: 7, name: "Position Reconciliation", stack: "Manual → Python", status: "Building", path: "Operations_Automation/07_Position_Reconciliation" },
  { id: 8, name: "Corporate Actions Processing", stack: "Manual → Python", status: "Building", path: "Operations_Automation/08_Corporate_Actions" },
  { id: 9, name: "P&L Attribution", stack: "Manual → Python", status: "Building", path: "Operations_Automation/09_PnL_Attribution" },
  { id: 10, name: "Cash / Nostro Reconciliation", stack: "Manual → Python", status: "Building", path: "Operations_Automation/10_Cash_Nostro_Reconciliation" },
  { id: 11, name: "Daily Report Generation", stack: "Manual → Python", status: "Building", path: "Operations_Automation/11_Daily_Report_Generation" },
]

function ProjectGroup({ title, folder, projects }: { title: string; folder: string; projects: Project[] }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs tracking-[0.15em] uppercase font-semibold" style={{ color: FOREGROUND, fontFamily: FONT_MONO }}>
          {title}
        </span>
        <a
          href={repoPath(folder)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs hover:underline"
          style={{ color: PRIMARY, fontFamily: FONT_MONO }}
        >
          <Github size={11} />
          GitHub <ExternalLink size={10} />
        </a>
      </div>
      <div className="border" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
        <div
          className="grid grid-cols-[40px_1fr_1fr_110px] text-[10px] tracking-[0.15em] uppercase bg-[#EEF5FB]/50 px-5 py-2.5 border-b"
          style={{ color: MUTED_FG, fontFamily: FONT_MONO, borderColor: "rgba(0,108,180,0.14)" }}
        >
          <span>#</span><span>Project</span><span>Stack</span><span>Status</span>
        </div>
        <div className="divide-y" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
          {projects.map((p) => (
            <a
              key={p.id}
              href={repoPath(p.path)}
              target="_blank"
              rel="noopener noreferrer"
              className="grid grid-cols-[40px_1fr_1fr_110px] px-5 py-3.5 hover:bg-[#E3F0FA]/70 transition-colors group items-center"
            >
              <span className="text-xs" style={{ color: MUTED_FG, fontFamily: FONT_MONO }}>{p.id}</span>
              <span className="text-sm font-medium group-hover:text-[#006CB4] transition-colors" style={{ color: FOREGROUND }}>{p.name}</span>
              <span className="text-xs" style={{ color: MUTED_FG, fontFamily: FONT_MONO }}>{p.stack}</span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: ACCENT }} />
                <span className="text-xs" style={{ color: ACCENT, fontFamily: FONT_MONO }}>{p.status}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export function PortfolioProjects() {
  return (
    <div>
      <p className="text-sm mt-1 mb-10 max-w-2xl" style={{ color: MUTED_FG }}>
        I automate financial data with 0% hallucination. Each project replicates a real workflow I performed — built
        from scratch, recorded, and open-sourced on GitHub.
      </p>

      <SectionLabel>How every project is built</SectionLabel>

      <div className="mt-4 mb-6 flex gap-3 px-4 py-3.5 bg-[#E3F0FA] border text-sm" style={{ borderColor: "rgba(0,108,180,0.2)" }}>
        <AlertCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: PRIMARY }} />
        <p className="leading-relaxed" style={{ color: MUTED_FG }}>
          <strong style={{ color: FOREGROUND }}>Note on Dummy Data —</strong> The proprietary financial data from my
          past roles at Lightwood Partners and KIER cannot be shared. Every project therefore starts with{" "}
          <strong style={{ color: FOREGROUND }}>dummy data I build from scratch</strong> — realistic synthetic
          datasets that replicate the structure and edge cases of real workflows, without any actual client or
          company information. This is Step 01. Steps 02–04 are then recorded and verified against that dummy
          baseline.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-px border" style={{ borderColor: "rgba(0,108,180,0.14)", backgroundColor: "rgba(0,108,180,0.14)" }}>
        {STEPS.map((step, i) => (
          <div key={step.num} className="bg-white p-6 relative">
            <div className="text-3xl font-light mb-3 leading-none" style={{ color: "rgba(0,108,180,0.2)", fontFamily: FONT_HEAD }}>
              {step.num}
            </div>
            <div className="text-sm font-semibold mb-2" style={{ color: FOREGROUND, fontFamily: FONT_HEAD }}>{step.label}</div>
            <p className="text-xs leading-relaxed" style={{ color: MUTED_FG }}>{step.desc}</p>
            {i < STEPS.length - 1 && (
              <div
                className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: PRIMARY }}
              >
                <ArrowRight size={10} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-10">
        <ProjectGroup title="IB Automation PJT" folder="IB_Automation" projects={IB_PROJECTS} />
        <ProjectGroup title="Operations Automation PJT" folder="Operations_Automation" projects={OPS_PROJECTS} />
      </div>
    </div>
  )
}
