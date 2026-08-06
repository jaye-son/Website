import { Github, ExternalLink, Eye, RefreshCw, Users } from "lucide-react"
import { PRIMARY, FOREGROUND, MUTED_FG, ACCENT, FONT_HEAD, FONT_MONO, repoPath } from "@/components/theme"

type Project = { id: number; name: string; stack: string; status: string; path: string }

const PRINCIPLES = [
  {
    icon: <Eye size={17} />,
    title: "Transparency",
    desc: "More coding, less AI black box",
  },
  {
    icon: <RefreshCw size={17} />,
    title: "Consistency",
    desc: "Same output, every time",
  },
  {
    icon: <Users size={17} />,
    title: "Collaboration",
    desc: "Abides by the company work policies",
  },
]

const PROJECTS: Project[] = [
  { id: 1, name: "DCF VBA Automation", stack: "VBA", status: "Building", path: "IB_Automation/01_DCF_Valuation" },
  { id: 2, name: "Market Analysis Automation", stack: "Python / Colab", status: "Building", path: "IB_Automation/02_Market_Analysis" },
  { id: 3, name: "Meeting Brief Automation", stack: "Python", status: "Building", path: "IB_Automation/04_Meeting_Brief" },
  { id: 4, name: "Operations Automation", stack: "Python", status: "Data Building", path: "Operations_Automation" },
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
      <p className="text-sm mt-1 mb-6 max-w-2xl" style={{ color: MUTED_FG }}>
        Each project replicates a real workflow I performed - using dummy data.
      </p>

      <div className="text-[10px] tracking-[0.22em] uppercase font-semibold mb-3" style={{ color: PRIMARY, fontFamily: FONT_MONO }}>
        What I Focus On
      </div>
      <div className="mb-10 border divide-y" style={{ borderColor: "rgba(0,108,180,0.14)" }}>
        {PRINCIPLES.map((p) => (
          <div key={p.title} className="flex items-center gap-3 px-4 py-2.5 flex-wrap">
            <span className="flex-shrink-0" style={{ color: PRIMARY }}>{p.icon}</span>
            <span className="text-sm font-semibold flex-shrink-0" style={{ color: FOREGROUND, fontFamily: FONT_HEAD }}>
              {p.title}
            </span>
            <span className="text-xs" style={{ color: MUTED_FG }}>{p.desc}</span>
          </div>
        ))}
      </div>

      <div className="space-y-10">
        <ProjectGroup title="Finance Automation PJT" folder="" projects={PROJECTS} />
      </div>
    </div>
  )
}
