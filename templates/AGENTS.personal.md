# <PackageOrProjectName> — Agent Guide

```text
profile: personal
```

공개 패키지·실험용이다. Cursor는 **이 repo + unity-studio-kit** 멀티 루트로 연다.

| Kit | 경로 |
|-----|------|
| 공통 | `unity-studio-kit/docs/common/` · `unity-studio-kit/.cursor/rules/common/` |
| 글쓰기 | `unity-studio-kit/docs/common/WritingGuide.md` |
| 프로필 | `unity-studio-kit/docs/personal/` · `unity-studio-kit/.cursor/rules/personal/` |

## 프로젝트 개요

- **목적:** <한 줄>
- **Git 루트:** 이 저장소 최상단
- **Unity:** `<UnityProjectFolder>/` (에셋은 여기만) — 루트와 동일하면 `./`

## 레이아웃

```text
<repo>/
├── AGENTS.md
├── README.md                 ← 한글. Install · Invariants · Out of scope
├── docs/
│   ├── architecture/
│   │   ├── README.md         ← Architecture 허브 (본편 2+일 때)
│   │   └── Architecture_<Feature>.md
│   └── notes/                ← 선택 (짧은 메모)
├── Assets/
│   ├── <PackageName>/        ← 설치·복사 단위
│   └── Demo/                 ← 선택. 놀이터. 비설치
```

## 에이전트가 지킬 것

- Kit **common** + **personal** (README 계약 + `Architecture_*`; Plan/Optimization/ADR는 요청 시만).
- `.meta` 내용을 손으로 만들거나 고치지 않음. 에셋을 옮기거나 지울 때는 `.meta`도 함께, 새 에셋은 Unity가 만든 `.meta`와 같은 커밋에.
- `ThirdParty/` · `Plugins/` 직접 수정 금지.
- 커밋은 사용자 **명시 요청** 시에만. Kit CommitMessages (`unity-studio-kit/docs/common/CommitMessages.md`) — `type(scope): 한글 제목` + **본문(why) 필수** (영어 필요 시 아래 override)
- Demo를 출시 스키마·필수 설치 경로로 취급하지 않음.

### 안전 (Kit 규칙을 읽지 못하는 도구도 지킨다)

- 삭제: `cmd` 삭제 명령(`rmdir` · `rd` · `del` · `erase`) 금지. 저장소 루트와 저장소 밖은 지우지 않는다. 디렉터리·재귀 삭제는 경로를 보여 주고 확인을 받은 뒤에만 한다. 절차: `unity-studio-kit/docs/common/ShellSafety.md`
- Git: 요청 없이 force push · hard reset · `git config` 변경 금지.
- 작업 폴더: 로컬 git 워크트리를 만들지 않고 이 폴더 하나에서 작업한다. 분리가 필요하면 클라우드에서 구현한다. 상세: `unity-studio-kit/docs/common/AgentWorkflow.md` §작업 폴더
- Unity 실행: 에디터가 닫혀 있을 때 아래 표의 테스트 래퍼만 실행한다. 빌드와 임의의 `-batchmode` 명령은 하지 않는다. 범위: `unity-studio-kit/docs/common/UnityCliAgent.md`
- Claude Code를 쓰면 `unity-studio-kit/templates/claude/settings.json`을 `.claude/settings.json`에 합쳐 `.meta` 편집과 위험한 삭제를 도구로도 막는다.

## 이 repo override (선택)

정본 `unity-studio-kit/docs/common/UnityCliAgent.md`. 에이전트는 에디터가 닫혀 있을 때 아래 테스트 래퍼만 실행한다. 진입점만 이 repo에 적는다.

| 항목 | 값 |
|------|-----|
| Unity CLI 진입점 (테스트 래퍼) | 예: `scripts/unity-test.bat` · `—` |
| Unity CLI 정본 문서 | 예: README §verify · `docs/architecture/Architecture_*.md` · — |

## 이 repo만의 메모 (선택)

- Kit와 다른 규약: <항목 — Kit 값을 override> (없으면 —)
- 네임스페이스: `<Namespace>`
- 의존: <예: Newtonsoft.Json>
- 기타: <불변조건 한두 줄 또는 README 링크>

### 커밋 (이 repo)

Kit CommitMessages (`unity-studio-kit/docs/common/CommitMessages.md`)를 따르고, 아래만 이 repo에서 정한다.

| 항목 | 값 |
|------|-----|
| 언어 | 한글 (Kit 기본) · 공개 패키지면 `영어`로 override |
| scope (정본) | 예: `package`, `demo`, `docs`, `ci` |
| 제목 이슈 번호 | 없음 (footer만) · 또는 `(#n)` |
