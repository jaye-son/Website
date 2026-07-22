import { PRIMARY, FONT_HEAD, FONT_MONO } from "@/components/theme"

export function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="text-2xl font-semibold tracking-tight" style={{ color: "#0A2540", fontFamily: FONT_HEAD }}>
      {children}
    </h2>
  )
}

export function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 mb-1">
      <div className="h-px w-4" style={{ backgroundColor: PRIMARY }} />
      <h3 className="text-xs tracking-[0.18em] uppercase font-semibold" style={{ color: PRIMARY, fontFamily: FONT_MONO }}>
        {children}
      </h3>
    </div>
  )
}
