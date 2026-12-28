# 이슈 트래커

스펙·구현 티켓의 정본은 이 repo의 GitHub Issues이다. 절차는 Kit DevelopmentProcess (`unity-studio-kit/docs/game/DevelopmentProcess.md`)를 본다.

## 관례

- 스펙: 기능당 이슈 하나. 라벨 `spec`. 본문: Problem · Stories · Out of Scope · Implementation Decisions
- 티켓: 이슈 하나 (합본 금지). 라벨 `ticket`. 스펙의 sub-issue로 만들고 선행 관계는 issue dependency로 건다. 본문에는 acceptance를 적는다
- 부모·선행 관계의 정본은 GitHub의 sub-issue와 issue dependency이다. 본문 `Parent: #<번호>`·`Blocked by: #<번호>`는 보조 표기이고, 이 기능을 쓸 수 없을 때만 정본을 대신한다
- 종류 (Type): GitHub Issue Type — `Bug`(고장·기대 동작 위반) · `Feature`(새 기능·규칙·콘텐츠) · `Task`(리팩터·CI·문서·조사). 스펙과 하위 티켓은 같은 Type을 쓴다. `Ready` 진입 전 필수
- 진행 상태 (Status): GitHub Project `Status` (`Backlog` · `Ready` · `In progress` · `In review` · `Done`)
- 트리아지 (Label): [triage-labels.md](triage-labels.md). 이슈당 최대 하나이고 `Status` 전환 시 이전 라벨을 뗀다. `Status`·`Type`과 겹치는 라벨(`in-progress`, `done`, `bug`, `enhancement`, `documentation`, `question`)은 쓰지 않는다
- 완료: Verify를 통과하고 구조가 바뀌었으면 Record까지 끝난 뒤 `Status = Done`으로 옮기고 triage 라벨을 떼며 이슈를 닫는다(`wontfix` 종료만 예외)
- 경과: 이슈 코멘트
- 한 세션 실험: `.scratch/<feature-slug>/`. 이 경로에만 있으면 이슈를 만들지 않는다

## 스킬이 "publish to the issue tracker"라고 할 때

`gh issue create --type <Bug|Feature|Task>`로 이 repo에 만든다. 라벨이 없으면 `gh label create`로 triage 표의 이름을 만든다.

- 스펙: `--type <Type> --label spec --label ready-for-agent`, Project `Status = Ready`
- 티켓: `--type <Type> --label ticket --label ready-for-agent --parent <스펙 번호>`, 선행 이슈가 있으면 `--blocked-by <번호>,<번호>`, Project `Status = Ready`
- 이미 만든 티켓: `gh issue edit <티켓> --parent <스펙 번호>` · `gh issue edit <티켓> --add-blocked-by <번호>`
- `--parent`·`--blocked-by`는 `gh` 2.94 이상에서 쓴다

## 스킬이 "fetch the relevant ticket"라고 할 때

`gh issue view <번호> --comments`로 읽는다. 부모와 선행 이슈는 `gh issue view <번호> --json parent,blockedBy`로 읽는다. `blockedBy`에는 닫힌 이슈도 나오므로 `state`를 확인한다.

## 로컬 파일

override 표의 Issue tracker 모드가 `로컬 티켓만`일 때만 `docs/plan/tickets/<feature-slug>/` 아래 `spec.md`와 `issues/<NN>-<slug>.md`를 쓴다. 그 외에는 이 파일을 만들지 않는다.
