---
name: ponytail-help
description: >-
  Quick reference for ponytail on mobile-idle: levels, six skills, Cursor
  usage (copy install, no plugin). One-shot display. Use for /ponytail-help,
  ponytail help.
license: MIT
---

# Ponytail Help (mobile-idle)

**Language:** [ponytail-locale-ko.md](../ponytail-locale-ko.md) — 이 카드 본문은 한국어로 표시.

Display this card when invoked. One-shot; do not change mode or write flag files. **카드 전체를 한국어로** 표시([ponytail-locale-ko.md](../ponytail-locale-ko.md)).

**이 저장소 설치:** [ponytail](https://github.com/DietrichGebert/ponytail) 스킬 6종을 `.cursor/skills/ponytail/` 번들에 복사 — upstream 플러그인·훅 아님. [README.md](../README.md). [`AGENTS.md`](../../../../AGENTS.md) + Kit C# 규칙이 ponytail 위에 적용됨. **답변 언어:** [ponytail-locale-ko.md](../ponytail-locale-ko.md).

## 레벨

| 레벨 | 트리거 | 동작 |
|------|--------|------|
| **Lite** | `/ponytail lite` 또는 lite 요청 | 요청대로 구현; 더 작은 선택지를 한 줄로 제시. |
| **Full** | `/ponytail` 또는 [ponytail](../ponytail/SKILL.md) 기본 | 최소 완결 변경, 필요한 곳만 검증, 마무리에 건너뛴 확인·리스크. |
| **Ultra** | `/ponytail ultra` | 구현 전 요청 중 근거 약한 부분 push back. |

레벨은 이 채팅에서 ponytail 스킬을 따르는 동안 유효. upstream은 훅으로 모드 유지; **이 repo는 훅 없으면 유지 안 됨**.

## 스킬 (mobile-idle)

| 스킬 | 트리거 | 역할 |
|------|--------|------|
| **ponytail** | `/ponytail` | 이 타이틀 Unity/C#/docs lazy 구현 모드. |
| **ponytail-review** | `/ponytail-review` | diff·커밋 리뷰. |
| **ponytail-audit** | `/ponytail-audit` | Project/Framework Scripts(또는 지정 폴더) 감사. |
| **ponytail-debt** | `/ponytail-debt` | `// ponytail:` / `// shortcut:` 원장. |
| **ponytail-gain** | `/ponytail-gain` | upstream 벤치 점수판(이 repo 실측 아님). |
| **ponytail-help** | `/ponytail-help` | 이 카드. |

커밋 요청 시: Kit `unity-studio-kit/docs/common/CommitMessages.md` + [`AGENTS.md`](../../../../AGENTS.md) §커밋.

**Cursor:** 스킬 이름 또는 `/ponytail-review` 등 입력; 프로젝트에서 스킬 활성화. 서브에이전트는 레벨·스킬을 다시 불러주지 않으면 ponytail 미적용일 수 있음.

## 해제

`stop ponytail` 또는 `normal mode`. `/ponytail` 또는 스킬 재호출로 재개.

## upstream 전용 (여기 미설정)

`PONYTAIL_DEFAULT_MODE`, `%APPDATA%\ponytail\config.json`, Claude/Codex 플러그인, Cursor `node scripts/cursor-hooks.js install` — upstream [INSTALL.md](https://github.com/DietrichGebert/ponytail/blob/main/INSTALL.md). 매 세션 자동 규칙은 훅 없으면 AGENTS 등에 수동 병합.

## 더 보기

https://github.com/DietrichGebert/ponytail
