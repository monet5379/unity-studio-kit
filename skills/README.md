# Shared Skills (`unity-studio-kit/skills/`)

모든 프로젝트(`game` · `prototype`)에서 공통으로 쓰는 **Matt Pocock 계열**과 **Ponytail 계열** 스킬의 단일 정본(SSOT)이다.

- 프로젝트마다 스킬 파일을 복사해 두지 않고, 로컬에서는 [`scripts/link-skills.ps1`](../scripts/link-skills.ps1)로 정션(Junction) 연결해 사용한다.
- 원격 에이전트(Grok 등)는 Public 저장소(`https://github.com/monet5379/unity-studio-kit/tree/main/skills`)를 직접 참조한다.
- 프로젝트별 차이(저장소 이름, Project 보드 번호, 테스트 명령어, 경로)는 각 프로젝트의 `AGENTS.md`와 `docs/agents/issue-tracker.md`에서 읽는다.

## 멀티모델 단계별 기본 스킬

| 단계 | 담당 모델 | 주로 쓰는 스킬 |
|------|-----------|----------------|
| 1. 기획 · 설계 · 이슈 분할 | **Claude Code** | `grill-with-docs` · `grilling` · `domain-modeling` · `codebase-design` · `to-spec` · `to-tickets` |
| 2. 구현 · 브랜치 · PR | **Grok 4.7** | `implement` · `tdd` · `ponytail` · `issue-to-pr` · `spec-to-prs` · `diagnosing-bugs` · 자체 점검 `mp-code-review` |
| 3. PR 교차 검증 리뷰 | **Gemini Neon** | `mp-code-review` · `ponytail-review` · `ponytail-audit` |
| 보조 · 탐색 | 공통 | `ask-matt` · `handoff` · `ponytail-debt` · `ponytail-gain` · `ponytail-help` · `setup-matt-pocock-skills` |

## 로컬 연결 방법 (Windows Junction)

```powershell
# 1) 현재 PC 전역 연결 (Claude Code + Antigravity/Codex 공용)
.\scripts\link-skills.ps1 -Global

# 2) 특정 프로젝트의 .claude/skills · .cursor/skills · .agents/skills에 연결
.\scripts\link-skills.ps1 -ProjectPath "C:\monet5379\game-prototype\project-theseus-proto" -Tools claude,cursor,agents
```
