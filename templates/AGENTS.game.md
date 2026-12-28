# <GameTitle> — Agent Guide

```text
profile: game
```

출시·팀 타이틀용이다. Cursor는 **이 repo + unity-studio-kit** 멀티 루트로 연다.

| Kit | 경로 |
|-----|------|
| 공통 | `unity-studio-kit/docs/common/` · `unity-studio-kit/.cursor/rules/common/` |
| 글쓰기 | `unity-studio-kit/docs/common/WritingGuide.md` |
| 프로필 | `unity-studio-kit/docs/game/` · `unity-studio-kit/.cursor/rules/game/` |

타이틀 전용 규칙·경로는 **이 파일**과 (있으면) `.cursor/rules/<title>/`에만 둔다. Kit를 수정하지 않는다.

## 프로젝트 개요

- **장르·한 줄:** <…>
- **Git 루트:** 이 저장소 최상단
- **Unity 프로젝트:** `<UnityProjectFolder>/` (에셋·씬·스크립트는 여기만)

## 저장소 레이아웃

| 경로 | 용도 |
|------|------|
| `AGENTS.md` | 이 파일 |
| `docs/` 또는 `Docs/` | GDD · Architecture · Plan (타이틀 정본) |
| `<UnityProjectFolder>/Assets/` | 에셋 |
| `.cursor/rules/<title>/` | 타이틀 전용 Cursor 규칙 (선택) |

Kit Assets·문서 관례: `unity-studio-kit/docs/game/AssetsLayout.md` · `Documentation.md` · `DevelopmentProcess.md`

## 에이전트가 지킬 것

### 안전 (Kit 규칙을 읽지 못하는 도구도 지킨다)

- 삭제: `cmd` 삭제 명령(`rmdir` · `rd` · `del` · `erase`) 금지. 저장소 루트와 저장소 밖은 지우지 않는다. 디렉터리·재귀 삭제는 경로를 보여 주고 확인을 받은 뒤에만 한다. 절차: `unity-studio-kit/docs/common/ShellSafety.md`
- Git: 요청 없이 force push · hard reset · `git config` 변경 금지.
- 작업 폴더: 로컬 git 워크트리를 만들지 않고 이 폴더 하나에서 작업한다. 분리가 필요하면 클라우드에서 구현한다. 상세: `unity-studio-kit/docs/common/AgentWorkflow.md` §작업 폴더
- Unity 실행: 에디터가 닫혀 있을 때 아래 표의 테스트 래퍼만 실행한다. 빌드와 임의의 `-batchmode` 명령은 하지 않는다. 범위: `unity-studio-kit/docs/common/UnityCliAgent.md`
- Claude Code를 쓰면 `unity-studio-kit/templates/claude/settings.json`을 `.claude/settings.json`에 합쳐 `.meta` 편집과 위험한 삭제를 도구로도 막는다.

### Unity / 에셋

- `.meta` 내용을 손으로 만들거나 고치지 않음. 에셋을 옮기거나 지울 때는 `.meta`도 함께, 새 에셋은 Unity가 만든 `.meta`와 같은 커밋에.
- 공유 Core UPM **소스·PackageCache** 직접 수정 금지 — manifest pin·소비 코드만.
- `ThirdParty/` · `Plugins/` 직접 수정 금지 (어댑터만 `Project/Scripts/ThirdPartyAdapters/`).
- 설계 `.md`는 Assets 밖.

### 프로세스 · 문서

- 진행·닫기: `unity-studio-kit/docs/game/DevelopmentProcess.md`. 스킬이 있으면 그 체인으로 진행하고, 없으면 같은 닫기 조건을 대화로 수행한다.
- 착수·DoD·Status: `unity-studio-kit/templates/docs/agents/triage-labels.md`. 진행 상태는 Project `Status`, 성격은 Issue `Type`, 착수는 `Status = Ready` · Type 지정 · `ready-for-agent`. 완료는 Verify(구조가 바뀌었으면 Record) 후 `Status = Done`으로 닫기.
- 작업 종류별 읽기: `unity-studio-kit/docs/game/Documentation.md` §작업 유형별 읽기. 이 repo는 경로만 채운다.
- 산출물은 규모에 비례한다. 작은 수정은 대화 한 줄로 Define한다. Plan·Architecture는 구조가 바뀔 때만 갱신한다.
- 글쓰기 WritingGuide · 형식 Documentation(Architecture 골격·ADR·설계 정본).
- 구조·계약 변경 시 해당 Architecture · 설계 정본 · (크면) Plan. Optimization은 추적 필요할 때만. 티켓 Record는 바뀐 페이지만.
- 스모크·QA **제안·실행**은 사용자 요청 전 금지. behavioral SC는 코드 리뷰만으로 pass 금지.
- 커밋은 사용자 **명시 요청** 시에만. Kit CommitMessages (`unity-studio-kit/docs/common/CommitMessages.md`) — `type(scope): 한글 제목` + **본문(why) 필수**

### 코딩

- Kit common C#·네이밍. 최소 diff는 프로젝트 `/ponytail`(있을 때).
- 네임스페이스: 주변·아래 override에 맞춤.

## 이 타이틀 override (채울 것)

Kit 규약과 다른 값은 반드시 이 표(또는 아래 커밋 표)에 적는다. 표에 없는 값은 Kit를 따른다.

| 항목 | 값 |
|------|-----|
| Unity 루트 | `<UnityProjectFolder>/` |
| 게임 스크립트 | 예: `Assets/Project/Scripts/` |
| 문서 루트 | 예: `Docs/<title>/` 또는 `docs/project/` |
| Kit 글쓰기 | `unity-studio-kit/docs/common/WritingGuide.md` |
| Kit 문서 정책 | `unity-studio-kit/docs/game/Documentation.md` |
| Architecture 형식 | `골격`(Kit 기본) 또는 `짧은` + 적용 경로 (Documentation §짧은 형식) |
| 톤 예외 경로 | 예: `docs/interview/` · `Docs/notes/` 또는 — |
| GDD 경로 | 예: `docs/project/gdd/` 또는 — |
| 설계 정본 (Technical Design) | 예: `docs/design/ClassStructure.md` 또는 — |
| Issue tracker | 이 repo의 GitHub Issues. 스펙 라벨 `spec`, 티켓 라벨 `ticket` · 스펙의 sub-issue |
| Issue tracker 모드 | GitHub (Kit 기본). 로컬 파일만 쓰려면 `로컬 티켓만` |
| Status 어휘 | triage 5종 라벨 이름만. Project `Status` 5단계·Issue `Type` 3종은 Kit 고정 |
| Optimization | 추적 시 `docs/.../optimization/` · 소규모면 — |
| behavioral seam | 예: `Demo.unity` Play 또는 — |
| 측정·「완료」제약 | (타이틀이 채움, 없으면 —) |
| 결과 기록 폴더 | 예: `docs/project/results/` · 없으면 —. 정본 `unity-studio-kit/docs/game/VerificationRecords.md` |
| 측정 명령·관련 경로 | 예: 측정 봇 명령 · 게임 규칙 스크립트, 시트 JSON, 측정 도구 경로 (없으면 —) |
| 버전 올리는 담당 | `<이름 또는 역할>` — 통합 브랜치에서만 |
| asmdef (Game 등) | `<…>` |
| 공유 Core 패키지 id | `<com.example.core>` (없으면 —) |
| 네임스페이스 루트 | `<…>` |
| Unity CLI 진입점 (테스트 래퍼) | 예: `scripts/unity-test.bat` · `—`(에디터만). 에이전트는 에디터가 닫혀 있을 때만 실행. 정본 `unity-studio-kit/docs/common/UnityCliAgent.md` |
| Unity CLI 정본 문서 | 예: `scripts/README.md` · `Architecture_Testing` · — |

### 커밋 (이 repo)

Kit CommitMessages (`unity-studio-kit/docs/common/CommitMessages.md`)를 따르고, 아래만 이 repo에서 정한다.

| 항목 | 값 |
|------|-----|
| 언어 | 한글 (Kit 기본) |
| scope (정본) | 예: `ui`, `save`, `docs`, `ci` — 레이아웃에 맞게 채움 |
| 패치노트·버전 경로 | (선택) 예: `docs/patch-note/` |
| 제목 이슈 번호 | 없음 (footer만) · 또는 `(#n)` |

### 자주 쓰는 경로

- 스테이지/도메인 enum: `<path>`
- Addressables JSON / Scriptable: `<path>`
- 기타: `<…>`

## 링크

- Kit game: `unity-studio-kit/docs/game/README.md`
- 타이틀 문서 허브: `<docs/README.md>`
