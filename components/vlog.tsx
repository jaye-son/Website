import { PRIMARY, FOREGROUND, MUTED_FG, FONT_HEAD, FONT_MONO, PANEL_BG } from "@/components/theme"

// 새 글은 이 배열 맨 위에 추가하면 됩니다.
const POSTS = [
  {
    date: "2026-12-15",
    title: "AI한테 IB 모델링 시켜봤더니 1등이 29.3점?!",
    body: [
      "12월 14일에 ATLAS-Finance-AA라는 시험이 공개되었음.",
      "시험: 가상의 IB 회사 앱들에 흩어진 자료를 모아다가 Excel 재무모델을 완성하는 과제",
      "결과:",
      "\"1등\" GPT-6.3 Astra 통과율 \"29.3%\"\n100개의 과제 중 43개는 어떤 모델도 통과 못 함",
      "즉 지금 AI는 \"모델은 만들지만, 믿고 맡기긴 아직\" 단계",
      "BUT",
      "IB 주니어 업무가 원래 자료 긁어모으고, 숫자 맞추고, 모델 돌리고, 피치북 만드는 것.",
      "AI가 그걸 29%까지 해냈다는 건 나머지 71%는..?",
      "1. 숫자가 왜 틀렸는가?\n2. 자료 출처는?\n-> 이 모든 것을 환각 없이 자동화하는 설계",
      "= AI가 모델을 만드는 시대에 \"왜\"를 묻는 능력이 가장 비싼 능력이 될거라고 봄",
    ],
    sourceLabel: "AlphaSignal — GPT-6.3 Astra tops banking AI test but passes only 29% of tasks",
    sourceUrl: "https://alphasignal.ai/news/gpt-6-3-astra-tops-banking-ai-test-but-passes-only-29-of-tasks",
  },
]

export function Vlog() {
  return (
    <div className="flex flex-col gap-8">
      {POSTS.map((post) => (
        <article
          key={post.title}
          className="rounded-xl p-6 sm:p-8"
          style={{ backgroundColor: PANEL_BG }}
        >
          <p className="text-[11px] tracking-[0.18em] uppercase mb-2" style={{ color: PRIMARY, fontFamily: FONT_MONO }}>
            {post.date}
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold leading-snug mb-5" style={{ fontFamily: FONT_HEAD, color: FOREGROUND }}>
            {post.title}
          </h3>
          <div className="flex flex-col gap-4">
            {post.body.map((paragraph, i) => (
              <p key={i} className="text-sm leading-relaxed whitespace-pre-line" style={{ color: FOREGROUND }}>
                {paragraph}
              </p>
            ))}
          </div>
          <p className="text-xs mt-6" style={{ color: MUTED_FG }}>
            출처:{" "}
            <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#006CB4]">
              {post.sourceLabel}
            </a>
          </p>
        </article>
      ))}
    </div>
  )
}
