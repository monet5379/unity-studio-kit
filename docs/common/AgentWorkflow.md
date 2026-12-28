# 에이전트 워크플로

모든 프로필 공통으로, 에이전트가 **어디까지 손대고 어떻게 최소로 고칠지**를 정한다. 
프로필별 Plan·Architecture 무게는 personal / game 문서를 따른다.

규칙: [`agent-scope.mdc`](../../.cursor/rules/common/agent-scope.mdc)

## 스코프

- 변경 전 In Scope / Out of Scope를 확인한다.
- 작업 전에 관련 타입·씬·프리팹·테스트를 조사한다.
- 요청과 **직접 관련된** 파일만 수정한다. 무관한 리팩터·포맷 일괄 변경은 금지다.
- 범위를 넓힐 때는 사용자 확인을 받거나, Plan에 확장 근거를 적는다.
- 큰 리팩터·구조 변경은 Plan과 구현을 나눈다. game 프로필·프로젝트 규칙이 Plan을 요구할 때이다.
- 명시 요청 없는 public API 시그니처 변경은 금지다.
- `ThirdParty/` · `Plugins/` · 벤더 Assets는 **직접 수정하지 않는다** (어댑터만 프로젝트 코드에).
- 다른 저장소의 공유 패키지 소스·캐시는 이 워크스페이스에서 수정하지 않는다. 소비 프로젝트는 manifest pin·호출 코드만 두고, 구현은 그 패키지 정본 repo에서 한다.

## 작업 폴더

저장소마다 기존 폴더 하나에서 브랜치를 바꿔 작업한다. **로컬 git 워크트리를 만들지 않는다.** 구현뿐 아니라 테스트와 측정도 그 폴더에서 한다.

- `git worktree add`와 에이전트 도구의 워크트리 격리 옵션을 쓰지 않는다. 워크트리를 기본으로 만드는 도구에서는 그 기능을 끈다.
- 동시에 진행하거나 따로 떼어야 하는 작업은 클라우드에서 구현한다. 클라우드를 쓸 수 없으면 같은 폴더에서 차례로 한다.
- 폴더에 커밋하지 않은 변경이 있으면 내 커밋에 섞지 않는다. 브랜치를 바꿀 수 없거나 그 변경이 테스트·측정 결과에 영향을 주면 멈추고 사용자에게 알린다.

## 정본 우선순위

- 프로젝트 `AGENTS.md` override > Kit profile(personal / game / prototype) > Kit common. override는 AGENTS의 override 표에 적힌 값만 해당한다.
- 코드 > 프로젝트 정본 문서 (game: Architecture ≥ 설계 정본 · personal: Architecture ≥ README Invariants). game의 스킬 규칙 사다리는 [DevelopmentProcess](../game/DevelopmentProcess.md#스킬-규칙-우선순위).

override 표(또는 커밋 표)에 적었을 때 Kit와 달라도 되는 항목이다.

| 항목 | 적을 곳 |
|------|---------|
| Unity 루트·문서 루트·GDD·설계 정본·Assets·asmdef·네임스페이스 | override 표 |
| scope·언어·패치노트 경로 | 커밋 표 |
| 제목 이슈 번호 `(#n)` | 커밋 표. 행이 없으면 footer만 |
| triage 5종의 `Status:` 오른쪽 열 | override 표. Project `Status`·Issue `Type`은 제외 |
| Issue tracker 경로 | override 표. game에서 없으면 이 repo의 GitHub Issues (스펙 라벨 `spec`, 티켓 라벨 `ticket`) |
| Issue tracker 모드 | override 표. game에서 없으면 GitHub가 정본. `로컬 티켓만`처럼 다를 때만 적는다 |
| Unity CLI 진입점·정본 문서 | override 표 |
| const 등 네이밍 delta | override 표. 근거를 같이 적는다 |
| 톤 예외 경로 | override 표 |
| behavioral seam | override 표 |

공통 스킬 정본(Matt Pocock · Ponytail)은 이 Kit의 [`skills/`](../../skills/README.md)에 두고, 로컬 프로젝트나 전역에는 [`scripts/link-skills.ps1`](../../scripts/link-skills.ps1)로 정션 연결한다. type은 [CommitMessages](CommitMessages.md)의 9종만이다.

## 포니테일

이해한 뒤 **최소 diff**. YAGNI · 기존 헬퍼 재사용 · 표준 라이브러리 우선.  
비 trivial 로직 뒤에는 깨지면 실패하는 **실행 가능한 검증 하나**(작은 assert/테스트; 무거운 fixture 불필요)를 남긴다.  
이 검증은 코드 안의 assert·작은 테스트이다. Play·스모크·QA 제안은 game이면 [DevelopmentProcess](../game/DevelopmentProcess.md) §Verify를 따른다.

공통 Ponytail 6종 스킬 정본은 이 Kit의 [`skills/`](../../skills/README.md)에 두며, 로컬에서는 [`scripts/link-skills.ps1`](../../scripts/link-skills.ps1)로 정션 연결해 중복 복사 없이 사용한다 ([DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail), MIT · 고지: [`NOTICE`](../../NOTICE)).

## 검증

- 가능한 한 작은 단위로 진행한다.
- C# 변경 후 관련 asmdef 참조를 코드에서 확인한다.
- 에디터가 닫혀 있으면 `AGENTS.md`에 적힌 테스트 래퍼로 관련 테스트를 돌린다. 그 밖의 Unity headless 실행은 하지 않는다. [UnityCliAgent.md](UnityCliAgent.md).
- 실행하지 못한 검증은 **미실행**으로 보고한다.
- 비 trivial 로직의 인라인 검증(assert·작은 테스트)은 포니테일을 따른다.
- Play·스모크·QA 러너·「테스트해 보라」 제안은 프로필 규칙을 따른다. game은 DevelopmentProcess §Verify다.
- 큰 구조 변경 시 프로젝트 문서(있으면 Architecture 등)를 같이 맞춘다. 문서 형식의 상세는 personal / game 프로필을 따른다.

## 프로필

프로세스 무게·Plan·배포 규약은 `docs/personal/` · `docs/game/` · `docs/prototype/` (및 해당 `.cursor/rules`)에서 정한다. GitHub Issues · PR 진행은 [MultiModelWorkflow.md](MultiModelWorkflow.md)를 따른다.
