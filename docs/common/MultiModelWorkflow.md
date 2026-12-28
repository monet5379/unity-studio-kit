# 이슈 · PR 워크플로우 (common)

기획·설계, 구현, 리뷰를 단계로 나누고 **GitHub Issues · PR**로 이어 가는 공통 규약이다. `game`과 `prototype` 양쪽에 적용한다.

관련: [AgentWorkflow.md](AgentWorkflow.md) · [CommitMessages.md](CommitMessages.md)

## 단계별 기본 스킬

| 단계 | 입력 | 산출물 | 기본 스킬 (`skills/`) |
|------|------|--------|------------------------|
| 1. 기획 · 설계 · 분해 | 요구사항 · 기존 코드/ADR | 스펙 이슈(`spec`) · 하위 구현 티켓(`ticket`) | `grill-with-docs` · `domain-modeling` · `to-spec` · `to-tickets` |
| 2. 구현 · 브랜치 · PR | `Ready` 상태 구현 티켓 | `issue/<번호>-<slug>` 브랜치 · 커밋 · PR | `implement` · `tdd` · `ponytail` · `issue-to-pr` · 자체 점검 `mp-code-review` |
| 3. PR 리뷰 | 열린 PR diff · 스펙 이슈 | PR 리뷰 코멘트 · 승인/수정 판정 | `mp-code-review` · `ponytail-review` · `ponytail-audit` |
| 4. 최종 확인 · 머지 (CI + 사람) | 통과한 CI · 리뷰 완료 PR | Merge commit · 이슈 `Done` 마감 | — |

- 공통 스킬 정본은 이 저장소의 [`skills/`](../../skills/README.md)에 둔다. 로컬에서는 [`scripts/link-skills.ps1`](../../scripts/link-skills.ps1)로 정션 연결하고, 원격 에이전트는 Public GitHub URL(`skills/`)을 직접 참조한다.
- 프로젝트별 예외는 각 저장소 `AGENTS.md` 또는 `docs/agents/`에 override로 둔다.

## 단계별 규약

### 1. 기획 · 설계

- 기능당 스펙 이슈 하나(`--label spec --label ready-for-agent`)를 만든다. 본문에 Problem · User Stories · Out of Scope · Success Criteria · Testing Decisions를 적는다.
- 스펙 아래에 합본 없는 구현 티켓(`--label ticket --label ready-for-agent`)을 쪼갠다. 스펙의 sub-issue로 만들고(`gh issue create --parent <스펙>`), 선행 의존은 GitHub issue dependency로 건다(`--blocked-by <번호>`). 본문의 `Parent:`·`Blocked by:`는 보조 표기이고, 두 기능을 쓸 수 없는 저장소에서만 정본을 대신한다.
- **완료 조건과 검증 명령어 필수**: 각 티켓에는 "무엇을 바꿀지"뿐 아니라 통과 기준과 실행할 검증 명령어(예: Unity CLI 테스트, `node scripts/check.mjs`)를 함께 적는다.

### 2. 구현 · PR

- `Ready` 상태이고 열린 blocker가 없는 티켓만 착수한다.
- 티켓 하나당 브랜치 하나(`issue/<번호>-<slug>`)를 만든다. 선행 티켓 PR이 열려 있으면 그 브랜치를 base로 쌓는다.
- [AgentWorkflow.md](AgentWorkflow.md)의 스코프 제한과 최소 diff(포니테일) 원칙을 따른다.
- 커밋 메시지는 [CommitMessages.md](CommitMessages.md)와 프로젝트 커밋 표를 따른다.
- 티켓에 적힌 검증을 통과한 뒤 PR을 올리고, 본문에 `Refs #<티켓>`과 검증 결과를 남긴다. Unity 테스트는 [UnityCliAgent.md](UnityCliAgent.md)의 범위에서 에이전트가 직접 돌리고, 돌릴 수 없으면 사용자가 넘긴 결과를 쓴다.
- `Closes`·`Fixes`는 쓰지 않는다. 기본 브랜치에 머지되는 순간 Verify·Record 확인 없이 이슈가 닫힌다.

### 3. PR 리뷰

- 리뷰 관점은 **스펙 불일치 · 정확성 버그 · 규칙(AGENTS/ADR) 위반 · 회귀 위험**으로 좁힌다. 근거 없는 스타일 취향 지적은 피한다.
- 판정은 **머지 권장 / 수정 필요 / 사람 판단 필요 / 닫기 권장** 중 하나로 남긴다.
- 수정이 필요하면 파일·줄·구체적 근거를 남겨 1~2회 안에 닫을 수 있게 한다.

### 4. 머지 · 마감

- CI(테스트·가드)와 PR 리뷰가 모두 완료되면 머지한다.
- 머지는 merge commit을 기본으로 하며, 구조·계약 변경이 있으면 ADR/GLOSSARY 기록 뒤 이슈를 `Done`으로 닫는다.

## GitHub Issues 축 분리 (공통)

| 축 | 도구 | 값 |
|----|------|----|
| 진행 상태 | Project `Status` | `Backlog` · `Ready` · `In progress` · `In review` · `Done` |
| 성격 | Issue `Type` | `Bug` · `Feature` · `Task` (스펙과 하위 티켓은 동일 Type) |
| 단위 · 판단 | `Label` | `spec` · `ticket` · triage 5종(`needs-triage` · `needs-info` · `ready-for-agent` · `ready-for-human` · `wontfix`). 정본은 [triage-labels](../../templates/docs/agents/triage-labels.md) |

`Status`·`Type`과 겹치는 라벨(`in-progress`, `done`, `bug`, `enhancement` 등)은 쓰지 않는다. 막힌 상태는 라벨이 아니라 issue dependency로, 결정 대기는 `needs-info`로 나타낸다.

## 에이전트 Kit 접근성

로컬 샌드박스 에이전트와 원격 CLI 에이전트가 모두 이 Kit을 읽을 수 있도록 프로젝트 `AGENTS.md` 상단에 두 경로를 함께 적는다.

- **로컬 멀티 루트 (`kit_local`)**: 프로젝트와 `unity-studio-kit`을 같은 워크스페이스(`*.code-workspace`)에 열어 로컬 에이전트가 즉시 읽게 한다.
- **원격 백업 (`kit_remote`)**: `https://github.com/monet5379/unity-studio-kit` (Public 저장소)을 함께 적어 원격 에이전트도 `gh api` 등으로 정본을 직접 조회하게 한다.
