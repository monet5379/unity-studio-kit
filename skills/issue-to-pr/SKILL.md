---
name: issue-to-pr
description: "티켓 이슈 하나를 받아 브랜치 생성부터 구현·자체 리뷰·수정·로컬 테스트·PR까지 이어서 한다."
disable-model-invocation: true
---

# 이슈 → PR

사용법: `/issue-to-pr <이슈 번호>`. 받은 번호는 늘 티켓 하나로 다룬다. 상위(스펙) 이슈의 하위 이슈를 한꺼번에 진행하려면 [`/spec-to-prs`](../spec-to-prs/SKILL.md)를 쓴다. 결정과 이유는 mobile-idle 저장소의 ADR 0053(`docs/adr/0053-issue-to-pr-pipeline-and-local-test-runs.md`) · ADR 0059(`docs/adr/0059-spec-to-prs-skill-and-stacked-sub-issues.md`)에 있다.

흐름에서 이 스킬이 맡는 곳은 PR 생성까지다. 그 뒤 PR 리뷰와 CI, 사람 확인을 거쳐 머지한다.

저장소 이름(`<owner>/<repo>`), 기본 base 브랜치(`develop` 또는 `main`), Project 보드 번호, 로컬 테스트 명령어는 현재 저장소의 `AGENTS.md`와 `docs/agents/issue-tracker.md`에서 읽는다.

이 스킬을 부른 것이 아래 일의 명시 요청이다: 브랜치 생성, 커밋, 푸시, Draft PR 생성, 이슈 라벨 변경, Unity CLI 테스트 실행(`scripts/unity-test*.bat` · `scripts/unity-cli-prep.bat`), 이슈가 요구하는 측정(4단계 「측정」). 이 밖의 일(머지, Ready for review 전환, `develop`·`main` 직접 푸시, 다른 이슈 손대기)은 하지 않는다.

멈추는 경우에는 그 자리에서 멈추고, 어디까지 했는지와 사람이 정할 것을 한국어로 보고한다. 우회하지 않는다.

## 호출하는 쪽이 정하는 값

사람이 직접 부르면 기본값으로 돈다. 다른 스킬(`/spec-to-prs`)이 이 파일을 읽고 따를 때만 아래 값을 바꿔 넘긴다.

| 값 | 기본 | 바꾸면 |
|----|------|--------|
| 고정점 `<base>` | `origin/develop` | 넘긴 브랜치에서 분기하고, 리뷰·커밋 확인·Meta guard 범위와 PR base를 그 브랜치로 둔다 |
| `Blocked by` 판정 | 0단계 3번을 이 스킬이 한다 | 호출하는 쪽이 했으면 0단계 3번을 건너뛴다 |
| 마무리 보고 | 6단계를 한다 | 호출하는 쪽이 모으면 6단계를 건너뛴다 |

## 역할

메인 에이전트(이 스킬을 받은 대화)는 진행과 판단만 맡고 코드를 직접 쓰지 않는다. 메인 컨텍스트에는 이슈 요약, 단계별 결과 요약, 멈출지 판단만 쌓는다.

| 일 | 누가 |
|----|------|
| 시작 조건·브랜치·라벨 | 메인 |
| 구현 | 구현 서브에이전트 (2단계) |
| 리뷰 | 메인이 `mp-code-review`를 부른다 (안에서 서브에이전트 2개) |
| 리뷰 지적·테스트 실패 수정 | 수정 서브에이전트 (3·4단계) |
| 전체 테스트(`-Lane All`)·측정·푸시·Draft PR | 메인 |

서브에이전트 규칙:

- 기본 범용 서브에이전트를 쓰고 `model` 인자를 넘기지 않는다(메인과 같은 모델).
- 서브에이전트는 이전 대화를 모른다. 지시문에 아래 **넘길 것**을 빠짐없이 적는다. 파일 내용은 붙이지 말고 경로를 적는다(작업 폴더를 공유한다).
- 포그라운드로 띄우고 끝날 때까지 기다린다. 코드를 고치는 서브에이전트는 한 번에 하나만 띄운다.
- 서브에이전트가 해도 되는 것: 파일 수정, 현재 브랜치에 커밋, `scripts\unity-test-editmode.bat -Filter …` · `scripts\unity-test-playmode.bat -Filter …`로 관련 테스트만 돌리기.
- 서브에이전트가 하지 않는 것: 브랜치 바꾸기, 푸시, PR, 이슈 라벨, `-Lane All`, `unity-cli-stop.bat -Force`, `mp-code-review` 호출, 테스트 삭제나 `[Ignore]`·`[Explicit]` 붙이기.
- 돌려받을 것(400단어 이내): 커밋 SHA와 제목, 바꾼 파일, 돌린 테스트와 결과, 못 한 것·확실하지 않은 것.

**넘길 것:** 이슈 번호와 제목, 이슈 본문 핵심(User Stories · Success Criteria · Testing Decisions), 부모 스펙 번호, 현재 브랜치 이름, 고정점 `<base>`, 이 단계의 할 일, 시작 전 변경 목록과 0단계 5번 규칙, 위 서브에이전트 규칙, `AGENTS.md`를 먼저 읽으라는 지시.

## 0. 시작 조건

하나라도 어긋나면 멈춘다.

1. `gh issue view <번호> --comments`로 현재 저장소의 이슈 본문·댓글을 읽고 제목을 말한다.
2. 라벨에 `ready-for-agent`가 있고 Issue `Type`이 채워져 있다. `ready-for-human` · `needs-info` · `needs-triage` · `wontfix`이거나 Project `Status`가 `In progress` · `In review` · `Done`이면 멈춘다.
3. 선행 이슈가 모두 닫혔다. GitHub issue dependency와 본문의 `Blocked by`를 둘 다 보고, 한쪽에라도 열린 이슈가 있으면 멈춘다. `gh issue view <번호> --json blockedBy --jq '[.blockedBy.nodes[] | select(.state == "OPEN") | .number]'`
4. 부모 스펙을 `gh api repos/{owner}/{repo}/issues/<번호>/parent`로 찾는다(404면 본문의 `Parent: #<번호>`를 본다. 그것도 없으면 부모 없음). 있으면 함께 읽는다. 리뷰 Spec 축과 테스트 판단의 기준이다.
5. `git status --porcelain`으로 커밋하지 않은 변경을 본다. 있어도 진행하고, 파일마다 경로와 `git hash-object` 값을 **시작 전 변경 목록**으로 적어 둔다(삭제된 파일은 "삭제"로 적는다). 로컬 작업일 수 있으므로 다음을 지킨다.
   - 목록의 파일은 커밋·stash·되돌리기 하지 않는다. 커밋할 때는 `git add -A`·`git add .`·`git commit -a`를 쓰지 않고 파일을 하나씩 지정한다.
   - 이미 스테이징된 변경이 있거나, 이슈 때문에 목록의 파일을 고쳐야 하거나, 1단계에서 브랜치를 바꿀 수 없으면 멈춘다.
   - 서브에이전트가 끝날 때마다, 그리고 푸시 직전에 `git diff --name-only <base>...HEAD`에 목록의 파일이 없는지 보고 해시를 다시 비교한다. 커밋에 들어갔거나 이슈 구현 때문에 바뀌었으면 멈춘다. Unity 재임포트로 바뀌었으면 그대로 두고 PR `<details>`에 적는다.
   - `/spec-to-prs`가 부를 때는 이 완화를 쓰지 않는다. 변경이 있으면 멈춘다.
6. 이 이슈의 열린 PR이나 원격 브랜치 `issue/<번호>-*`가 없다. 있으면 멈춘다.
7. `scripts\unity-cli-stop.bat`(인자 없음, 목록만)로 프로젝트를 잡은 프로세스를 본다. GUI 에디터가 열려 있으면 멈추고 닫아 달라고 한다. `-IncludeEditor`는 쓰지 않는다. 저장 안 한 작업이 날아간다. batch/CLI 잔여만 있으면 `scripts\unity-cli-stop.bat -Force`로 정리한다.

## 1. 브랜치

```powershell
git fetch origin
git switch -c issue/<번호>-<slug> <base>
```

`<slug>`는 이슈 제목을 영어 kebab-case 3~5단어로 줄인다. 이슈에서 `ready-for-agent` 라벨을 떼고 Project `Status`를 `In progress`로 바꾼다.

## 2. 구현

구현 서브에이전트를 띄운다. `implement` 스킬은 `disable-model-invocation`이라 모델이 Skill로 부를 수 없다. 지시문에 이렇게 적는다.

- `.claude/skills/implement/SKILL.md`를 읽고 그 절차대로 이 이슈를 구현한다. 단, 마지막의 `mp-code-review` 호출은 하지 않는다(메인이 한다).
- 테스트를 먼저 쓸 수 있는 곳은 `.claude/skills/tdd/SKILL.md`를 따른다.
- 끝나면 현재 브랜치에 커밋한다. 커밋 형식은 `AGENTS.md` 커밋 절을 따른다.

결과를 받으면 `git log <base>..HEAD --oneline`으로 커밋이 실제로 생겼는지 확인한다. 커밋이 없거나 서브에이전트가 "못 함"을 돌려주면 멈춘다.

## 3. 리뷰와 반영

메인이 Skill `mp-code-review`를 고정점 `<base>`로 부른다. 결과를 이렇게 나눈다.

| 결과 | 처리 |
|------|------|
| 문서화된 규칙 위반(hard) | 고친다 |
| Spec 누락·부분 구현·잘못된 구현 | 고친다 |
| 범위를 넘은 동작(scope creep) | 뺀다 |
| 냄새(judgement call) | 이슈 범위 안에서 작게 고칠 수 있으면 고치고, 아니면 PR `<details>`에 남긴다 |

고칠 것이 있으면 수정 서브에이전트를 띄운다. 지시문에는 **넘길 것**에 더해 고칠 항목을 리뷰 원문 그대로(파일·hunk·근거 규칙 포함) 적는다. 남길 judgement call은 넘기지 않고 메인이 PR용으로 적어 둔다.

수정 커밋을 확인한 뒤 `mp-code-review`를 한 번 더 부른다. 이 2차 리뷰에도 hard 위반이나 Spec 누락이 남으면 멈춘다(AGENTS.md 2회 왕복 규칙).

## 4. 로컬 테스트

mobile-idle 저장소 ADR 0036(`docs/adr/0036-ci-by-pr-origin-and-scheduled-auto-branch.md`)의 요청 PR 로컬 확인을 에이전트가 한다. 에디터 Test Runner 결과는 쓰지 않는다. 전체 테스트는 메인이 돌린다. 서브에이전트가 긴 명령을 어디까지 기다리는지 확인되지 않았다.

1. 0단계 7번처럼 프로젝트를 잡은 프로세스를 다시 본다.
2. `scripts\unity-test.bat -Lane All`을 돌리고 끝나기를 기다린다(레인마다 기본 timeout 900초, 두 레인이면 최대 30분). 셸 도구의 대기 시간을 그만큼 주거나, 백그라운드로 돌리고 끝을 확인한다. 결과 요약의 `Failures`만 읽고, 원인이 안 보일 때만 `project/mobile-idle/Logs/UnityCli/`의 XML·로그를 연다.
3. 실패하면 수정 서브에이전트를 띄운다. 지시문에는 **넘길 것**에 더해 실패한 테스트 full name, 실패 메시지, 결과 XML 경로를 적는다. 수정 커밋을 확인한 뒤 실패한 레인을 `-RerunFailed`로 다시 돌린다(`unity-test-editmode.bat -RerunFailed` 등). 통과하면 마지막에 `-Lane All`을 한 번 더 돌린다.
4. 같은 테스트가 두 번 고쳐도 같은 이유로 실패하면 멈춘다. 세 번째 수정은 하지 않는다.
5. exit code `6`(이미 열림)이면 1번으로 돌아간다. 그래도 나면 멈춘다. 컴파일 실패·throw도 원인을 고칠 수 있으면 3번과 같은 횟수 제한으로 고치고, 인프라 문제(라이선스·CLI 경로)면 멈춘다.
6. 테스트를 고치려고 테스트를 지우거나 `[Ignore]`·`[Explicit]`를 붙이지 않는다. 기대값을 바꿔야 하면 스펙 근거를 커밋 본문에 쓴다.

측정:

이슈의 Success Criteria나 `AGENTS.md`가 이 변경에 수치를 요구할 때만 한다. 용어·기록 형식·재사용 조건은 Kit `unity-studio-kit/docs/game/VerificationRecords.md`가 정본이고, 결과 기록 폴더·측정 명령·관련 경로는 `AGENTS.md`에서 읽는다.

- 테스트가 통과하고 이 단계의 `.meta`까지 커밋한 뒤에 잰다. 그 뒤 코드를 고쳤으면 재사용 조건을 다시 본다.
- 재기 전에 현재 브랜치와 통합 브랜치(`origin/develop` 등)의 기록을 찾는다. 재사용 조건이 맞으면 다시 재지 않고 기록 경로를 PR에 적는다. 관련 경로가 바뀌었으면 맞는 기록을 변경 전 값으로 쓰고 변경 후만 잰다.
- 새로 쟀으면 기록 파일 하나를 만들어 따로 커밋한다. 관련 경로에 커밋하지 않은 변경이 있거나 결과 기록 폴더가 정해져 있지 않으면 파일을 만들지 않고 PR에만 적는다.
- 측정 명령이 없거나 기기·사람이 필요하면 재지 않고 PR에 "사람이 실행 필요"로 적는다.
- 빌드 버전은 올리지 않는다. 통합 브랜치에서 담당이 올린다.

`.meta` 처리:

- 새 에셋·`.cs`의 `.meta`는 Unity 배치가 만든 것만 짝 파일과 함께 커밋한다. 손으로 만들거나 고치지 않는다. 서브에이전트가 새 `.cs`를 만들고 테스트를 돌리지 않았으면 `.meta`가 아직 없다. 메인이 이 단계 테스트 뒤 생긴 `.meta`를 커밋한다.
- 배치 뒤 기존 `.meta`·`.asset`·`.prefab`·`ProjectSettings/`가 바뀌어 있으면(재임포트 잡음) 이 이슈 변경이 아닌 한 커밋하지 않는다. 되돌리기 전에 이슈와 관련 있는지 보고, 애매하면 PR `<details>`에 적고 커밋에서 뺀다.
- 푸시 전에 `bash scripts/check-meta-pairs.sh $(git merge-base <base> HEAD) HEAD`로 짝을 확인한다(CI Meta guard와 같은 검사).

## 5. 푸시와 Draft PR

1. 푸시 직전에 현재 브랜치가 `issue/<번호>-<slug>`인지 다시 확인한다.
2. `git push -u origin issue/<번호>-<slug>`.
3. `gh pr create --draft --base <base에서 origin/을 뗀 브랜치>`로 연다(기본 `develop`). 본문은 작업 중인 저장소의 `.github/pull_request_template.md` 형식이다.
   - `<base>`가 `origin/develop`이 아니면, 요약 위 첫 줄에 `> #<앞 PR> 위에 쌓은 PR — 그 PR이 머지되면 base가 develop으로 바뀐다. 순서대로 머지한다`를 둔다.
   - **요약:** 에이전트 초안 2~3문장을 쓰고 첫 줄에 `> 요약 초안 — 사람이 다듬는다`를 둔다.
   - **실행 결과:** 예) `scripts/unity-test.bat -Lane All: EditMode 전체 통과 · PlayMode 통과 · 플레이테스트 대기 · Backend 해당 없음 · Player 해당 없음`. 돌린 명령을 빼지 않는다(PR 본문 검사가 찾는다). 끝에 테스트한 커밋(`git rev-parse --short HEAD`를 테스트 직전에 적어 둔 값)을 붙이고, 측정이 있으면 기록 파일 경로와 새로 쟀는지 재사용했는지를 적는다. AGENTS.md 테스트 실행 기준 표에서 이 변경이 PlayMode Backend·Addressables·Player 대상이면 "사람이 실행 필요"로 적는다.
   - **`<details>`:** 변경 요약, 리뷰 반영 내역과 남긴 judgement call, 테스트 실행 횟수와 고친 실패, 커밋에서 뺀 파일, 시작 전 변경 목록(로컬 테스트는 이 파일들이 있는 상태로 돌았다고 적는다). 푸터에 `Refs #<번호>`. `Closes`·`Fixes`는 PR 본문 검사가 막으므로 쓰지 않는다.
   - 끝에 시스템이 정한 PR attribution 줄.
4. PR을 열면 Project `Status`를 `In review`로 바꾼다. PR 리뷰와 CI·사람 확인이 끝나면 머지한다.

## 6. 마무리 보고

한국어로 짧게:

- PR URL, 브랜치, 커밋 수
- 테스트 결과 한 줄, 측정이 있으면 재사용·새 측정 여부와 기록 경로
- 서브에이전트 실행 수(구현·수정)
- 다음 할 일: PR 리뷰, (필요 시) 플레이테스트·요약 다듬기, 실행 결과의 "플레이테스트 대기"를 결과로 바꾸기, Ready for review, 머지, 이슈 닫기
- 남긴 judgement call 수

이 스킬은 이슈를 `Status = Done`으로 옮기거나 닫지 않는다. `Refs`는 머지해도 이슈를 닫지 않으므로, 머지 뒤 사람이 닫거나 에이전트에게 닫아 달라고 요청해야 한다는 것을 보고에 적는다. 닫는 절차는 `docs/agents/issue-tracker.md`를 따른다. behavioral Success Criteria는 플레이테스트 전이라 pass로 적지 않는다.
