---
name: ponytail-gain
description: >-
  Show ponytail upstream benchmark savings (code, cost, speed). Not measured
  per mobile-idle repo. One-shot display. Use for /ponytail-gain, ponytail
  impact.
license: MIT
---

# Ponytail Gain (upstream benchmark)

**Language:** [ponytail-locale-ko.md](../ponytail-locale-ko.md) — 점수판 설명·경계 문구는 한국어.

Display this scoreboard when invoked. One-shot: do not change mode or write files.

Figures are from the published **ponytail** agentic benchmark (not this Unity title): headless Claude Code (Opus 5.5) on 39 tasks in a FastAPI + React repo, 5 runs each, vs the same agent without the skill. Source: [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) — `benchmarks/results/2026-10-07-agentic.md` and README.

## Scoreboard

ASCII 막대는 그대로 두고, 앞뒤 설명은 한국어.

```
  ponytail gain           벤치마크 · 39 tasks × 5 runs · Opus 5.5

  no-skill        ████████████████████  100%
  코드 줄 수      █████████···········   47%   ▼ 53%
  출력 토큰       ███████████·········   55%   ▼ 45%
  비용            ███████████████·····   74%   ▼ 26%
  시간            ████████████········   59%   ▼ 41%
  숨은 검증 통과  97%  (no-skill 96%)
  로직에 테스트 1개 필요 시 통과  98%  (no-skill 68%)

  mobile-idle (이 저장소):
    /ponytail-debt   — 게임 코드 deferral 마커 집계
    /ponytail-audit  — 여기서 더 줄일 수 있는 곳
```

## Honesty boundary

벤치마크 평균만 — 이 저장소에서 "N줄 절약" 같은 수치는 지어내지 않는다. 로컬 수치는 [ponytail-debt](../ponytail-debt/SKILL.md) 원장.

## Boundaries

One-shot display. Edits nothing.
