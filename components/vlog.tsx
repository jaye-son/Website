"use client"

import { useState } from "react"
import { PRIMARY, FOREGROUND, MUTED_FG, FONT_HEAD, FONT_MONO, PANEL_BG } from "@/components/theme"

// 새 글은 이 배열 맨 위에 추가하면 됩니다.
const POSTS = [
  {
    date: "2026-12-15",
    title: "리벨리온 몸값 5조ㅋㅋ 근데 이 판에서 제일 똑똑한 건 삼성임",
    body: [
      "회사부터.\n리벨리온은 AI 추론 칩(NPU) 설계하는 팹리스임. 공장은 없고 설계만 하고, 양산은 삼성 파운드리가 맡음.\n엔비디아 GPU 비싸니까 \"추론은 우리 칩으로 싸고 전기 덜 먹게 하세요\" 포지션임.",
      "몸값 추이 보셈.\n2022년 시리즈A 약 3,500억 → 2025년 9월 시리즈C 1조9,000억 → 올해 3월 프리IPO 3조4,000억 → 지금 투자 성사 시 5조.\n4년 새 약 14배ㅋㅋ",
      "실적은?\n2025년 매출 320억, 영업손실 1,205억.\n고객은 30여 곳으로 늘었고, 최대 고객인 SK텔레콤 비중은 절반 아래로 내려왔음.\n몸값 5조 / 매출 320억 = PSR 약 156배. 지금 실적이 아니라 미래 매출을 미리 당겨서 값 매긴 거임.",
      "여기서 삼성 등장.\n삼성전자가 미국법인·삼성카탈리스트펀드를 통해 약 2억 달러(약 2,655억, 보도에 따라 3,000억 안팎)를 넣고 지분 5~6%를 가져가는 방안을 검토 중임. 여기에 국내외 VC 1억 달러까지 더해 총 3억 달러 조달이 거론됨.\n아직 확정은 아니고, 세부 조건 조율 후 이르면 내년 1분기 마무리 전망임.",
      "왜 인수 안 함?\n인수하면 5조를 다 내야 하고 적자가 삼성 재무제표에 들어옴.\n지분만 사면 파운드리+HBM+패키징 세트 고객을 묶어두면서 리스크는 제한됨.\n리벨리온 칩이 삼성 공정 + 삼성 HBM으로 만들어지니까, 잘 팔리면 삼성은 세트로 먹음.",
      "그럼 VC만 돈 먹는 구조 되면?\n몸값 꺾이면 IPO 엑시트 막힘. 그때 출구는 삼성한테 지분 파는 그림도 가능함.\n삼성 입장에서는 지금 투자가 옵션임. 잘되면 생태계 고객 확보, 안 되면 싸게 인수할 기회까지 볼 수 있음.\n물론 이건 구조상 가능한 시나리오지, 삼성이 인수하겠다고 한 건 아님.",
      "상장 일정도 이미 한 번 밀렸음.\n올해 6월 상장예비심사 청구를 계획했다가 국민성장펀드 투자 대상으로 선정되면서 일정을 미뤘고, 내년 상장이 목표임.\n몸값은 5조까지 올랐으니 공모에서도 그 가격을 방어해야 함.",
      "반대로 회사는 5조에 맞는 실적 숙제를 안고 감.\nIPO 전에 매출로 증명 못 하면 다운라운드, 경영 압박, CEO까지 흔들릴 수 있음.\nVC한테는 포트폴리오 하나, 창업자한테는 전부임.",
      "한줄 요약: 몸값은 VC 가격표, 숙제는 회사 몫, 옵션은 삼성 몫임ㅋㅋ"
],
    sourceLabel: "서울경제",
    sourceUrl: "https://www.sedaily.com/article/20126013",
  },
  {
    date: "2026-12-15",
    title: "금리 인상 vs 인하? 금리 역전 포커스.",
    body: [
      "오늘 국고채 10년물 금리 연 3.588%로 10개월 만에 최저",
      "왜 내렸나?\n증시 하락 -> 돈이 안전한 10년 국고채로",
      "외국인이 주식은 2조8천억원어치 팔고, 국채선물은 사들였음.\n코스피는 장중에 5,000선 아래까지 밀리기도 했음.",
      "흔싸귀비",
      "안전한 10년물 국채는 귀해져 가격 상승. 금리 할인율은 하락.\n정부 입장에선 10년짜리 돈을 어제보다 싸게 빌릴 수 있게 된 거임.",
      "BUT",
      "국고채 3년물 단기 금리는 연 3.531%.\n(10년물이랑 차이가 5.7bp밖에 안 됨.)",
      "한국은행이 물가가 앞으로도 상당 기간 목표인 2%를 웃돌 거라고 보고 있음.",
      "So",
      "단기(3년물) 쪽: \"한은이 금리 올릴 수도 있음\"\n장기(10년물) 쪽: \"주식 무서우니까 일단 안전한 국고채로 숨자\"",
      "금리 인상 걱정으로 단기 금리가 높게 버티고, 장기금리는 위험회피로 금리가 내려가니까 곡선이 납작해지고 뒤집히는 거임.",
      "한줄 요약: 겁먹고 국고채로 갔지만, 시장은 금리 인하와 인상 시그널을 동시에 보내고 있음."
],
    sourceLabel: "연합뉴스",
    sourceUrl: "https://www.yna.co.kr/view/AKR20261215157851008",
  },
  {
    date: "2026-12-15",
    title: "내년 초 채권 발행이 한꺼번에 몰린다? 금리 상승? 글쎄...",
    body: [
      "국내 회사채도 늘고, 정부·기관 달러채도 1월에만 40~50억 달러 발행 예정임.",
      "그럼 공급 폭발해서 금리 오르는 거 아냐?",
      "BUT",
      "국내 회사채는 얘기가 다름.\nKB증권 말로는 1분기 발행이 대부분 만기 차환임.",
      "쉽게 말하면, 새 빚을 찍어내는 게 아니라, 만기 된 거 갚으려고 다시 빌리는 것. (카드 돌려막기)",
      "실제로 AA-급 3년물 회사채 금리는 12월 11일 기준 4.24%까지 내려왔음.",
      "공급이 많으면 이 회사채 금리가 올랐을 텐데, 오히려 떨어졌음.",
      "회사채는 내년 금리를 끌어올릴 만큼의 모멘텀을 가지지 않음.",
      "BUT",
      "달러채가 있음.",
      "달러채는 한국 정부나 기업이 외국에서 \"달러로 빌리는\" 돈임.",
      "해외 투자자 돈이 훨씬 큼. 해외 투자자들한테 돈을 빌림 = 달러채",
      "근데 내년 1월에 정부, 한미 전략투자공사, 수출입은행, 산업은행이 한꺼번에 달러채를 찍는다는 거임.",
      "해외 투자자의 프리미엄 = 가산금리\n빌리려는 사람들이 몰리면, 해외 투자자가 \"이자 더 줘야 빌려줄게\" 하면서 가산금리를 붙임.",
      "한줄 요약: 국내 회사채는 금리 인상 재료 아님. 달러채의 1월 가산금리 봐야 함.",
      "한국물 기사: https://www.thebell.co.kr/front/newsview.asp?key=202612011418478640101653"
],
    sourceLabel: "이투데이 — KB증권, 내년 초 회사채 발행 늘어도 공급 부담 제한적",
    sourceUrl: "https://m.etoday.co.kr/news/view/2660768",
  },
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

const PAGE_SIZE = 9

export function Vlog() {
  const [page, setPage] = useState(0)
  const [openTitle, setOpenTitle] = useState<string | null>(null)
  const pageCount = Math.max(1, Math.ceil(POSTS.length / PAGE_SIZE))
  const visible = POSTS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)
  const openPost = POSTS.find((p) => p.title === openTitle)

  if (openPost) {
    return (
      <div className="flex flex-col gap-6">
        <button onClick={() => setOpenTitle(null)} className="self-start text-sm underline" style={{ color: PRIMARY }}>
          ← 목록으로
        </button>
        <article className="rounded-xl p-6 sm:p-8" style={{ backgroundColor: PANEL_BG }}>
          <p className="text-[11px] tracking-[0.18em] uppercase mb-2" style={{ color: PRIMARY, fontFamily: FONT_MONO }}>{openPost.date}</p>
          <h3 className="text-xl sm:text-2xl font-semibold leading-snug mb-5" style={{ fontFamily: FONT_HEAD, color: FOREGROUND }}>{openPost.title}</h3>
          <div className="flex flex-col gap-4">
            {openPost.body.map((paragraph, i) => (
              <p key={i} className="text-sm leading-relaxed whitespace-pre-line" style={{ color: FOREGROUND }}>{paragraph}</p>
            ))}
          </div>
          <p className="text-xs mt-6" style={{ color: MUTED_FG }}>
            출처:{" "}
            <a href={openPost.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#006CB4]">{openPost.sourceLabel}</a>
          </p>
        </article>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((post) => (
          <article key={post.title} onClick={() => setOpenTitle(post.title)} className="rounded-xl p-5 cursor-pointer" style={{ backgroundColor: PANEL_BG }}>
            <p className="text-[11px] tracking-[0.18em] uppercase mb-2" style={{ color: PRIMARY, fontFamily: FONT_MONO }}>{post.date}</p>
            <h3 className="text-base font-semibold leading-snug mb-3" style={{ fontFamily: FONT_HEAD, color: FOREGROUND }}>{post.title}</h3>
            <p className="text-sm leading-relaxed whitespace-pre-line line-clamp-6" style={{ color: MUTED_FG }}>
              {post.body.slice(0, 4).join("\n")}
            </p>
          </article>
        ))}
      </div>
      {pageCount > 1 && (
        <div className="flex items-center justify-center gap-4">
          <button disabled={page === 0} onClick={() => setPage(page - 1)} className="text-sm underline disabled:opacity-40" style={{ color: PRIMARY }}>이전</button>
          <span className="text-sm" style={{ color: MUTED_FG }}>{page + 1} / {pageCount}</span>
          <button disabled={page >= pageCount - 1} onClick={() => setPage(page + 1)} className="text-sm underline disabled:opacity-40" style={{ color: PRIMARY }}>다음</button>
        </div>
      )}
    </div>
  )
}
