---
name: spec-to-prs
description: "상위(스펙) 이슈를 받아 시작할 수 있는 sub-issue를 의존 순서대로 하나씩 issue-to-pr 절차로 PR까지 잇는다. 앞 하위 이슈의 PR이 열려 있으면 그 브랜치 위에 쌓는다."
disable-model-invocation: true
---

# 스펙 → PR 여러 개

사용법: `/spec-to-prs <상위 이슈 번호>`. 결정과 이유는 mobile-idle 저장소의 ADR 0057(`docs/adr/0057-issue-to-pr-parent-issue-mode.md`) · ADR 0059(`docs/adr/0059-spec-to-prs-skill-and-stacked-sub-issues.md`)에 있다.

이 스킬은 고르고, 순서를 정하고, 보고를 모으는 일만 한다. 하위 이슈 하나를 처리하는 절차는 [`issue-to-pr/SKILL.md`](../issue-to-pr/SKILL.md)다. `issue-to-pr`는 Skill로 부를 수 없으니, 하위 이슈마다 그 파일을 읽고 1~5단계를 따른다. 멈춤 조건, 서브에이전트 규칙, `.meta` 처리, PR 형식은 그 파일이 정본이다.

이 스킬을 부른 것은, 대상으로 고른 하위 이슈 각각에 대해 `issue-to-pr`가 정한 일(브랜치, 커밋, 푸시, Draft PR, 라벨 변경, Unity CLI 테스트, 이슈가 요구하는 측정)을 해 달라는 명시 요청이다. 고르지 않은 이슈와 상위 이슈 자체의 라벨·상태는 손대지 않는다. 머지, Ready for review 전환, rebase, force-push는 하지 않는다.

## 0. 시작

1. `gh issue view <번호> --comments`로 현재 저장소의 상위 이슈를 읽고 제목을 말한다. 상위 이슈에는 `ready-for-agent`를 요구하지 않는다.
2. sub-issue를 가져온다:
   `gh api repos/{owner}/{repo}/issues/<번호>/sub_issues --paginate --jq '.[] | {number, title, state, labels: [.labels[].name]}'`
   본문에만 `Parent: #<번호>`를 적은 티켓도 찾아 합친다:
   `gh issue list --state open --label ticket --limit 500 --json number,title,state,labels,body --jq '.[] | select(.body | test("(?m)^Parent: #<번호>\\s*$")) | {number, title, state, labels: [.labels[].name]}'`
   이렇게 찾은 티켓은 sub-issue와 똑같이 다루고, 연결이 빠졌다고 보고에 적는다. 연결을 대신 고치지는 않는다.
   둘 다 없으면 멈추고, 티켓 하나라면 `/issue-to-pr`를 쓰라고 안내한다.
3. `issue-to-pr` 0단계 5·7번(작업 트리, Unity 프로세스)을 확인한다.

## 1. 대상 고르기

열린 sub-issue 중 `ready-for-agent`가 있고, Issue `Type`이 채워져 있고, Project `Status`가 `In progress`·`In review`·`Done`이 아니고, `issue-to-pr` 0단계 6번(열린 PR·원격 브랜치)을 통과한 이슈를 본다. 각 이슈의 선행 이슈로 나눈다. 선행 이슈는 `issue-to-pr` 0단계 3번처럼 GitHub issue dependency와 본문 `Blocked by`를 합친 것이다.

| 선행 이슈 | 판정 | `<base>` |
|-----------|------|----------|
| 모두 닫힘 | 진행 | `origin/develop` |
| 열린 이슈가 정확히 하나이고, 그 이슈에 `issue/<번호>-*` 브랜치의 열린 PR이 있음 | 쌓아서 진행 | `origin/<그 PR head 브랜치>` |
| 열린 이슈가 정확히 하나이고, 그 이슈도 이번 대상임 | 대기 (앞 이슈가 PR까지 가면 쌓아서 진행) | — |
| 그 밖 (열린 막는 이슈가 둘 이상, 막는 이슈에 PR도 없고 대상도 아님) | 제외 | — |

대상, 대기, 제외한 이슈를 이유와 `<base>`까지 표로 먼저 보여 준다. 진행할 이슈가 없으면 멈춘다.

## 2. 진행

진행할 이슈를 의존 순서대로 하나씩 처리한다. 의존이 없는 이슈끼리는 번호가 작은 것부터 한다.

1. `issue-to-pr/SKILL.md`를 읽고 그 1~5단계를 이 하위 이슈에 따른다. 그 파일의 "호출하는 쪽이 정하는 값"은 이렇게 넘긴다.
   - `<base>`: 1번 표의 값
   - `Blocked by` 판정: 이 스킬이 했다(0단계 3번 건너뜀)
   - 마무리 보고: 하지 않는다(이 스킬 3번에서 모은다)
2. Draft PR까지 가면 PR URL, 테스트 한 줄, head 브랜치를 기록한다. 이 이슈를 기다리던 대기 이슈를 `<base>` = `origin/<이 PR head 브랜치>`로 진행 목록에 넣는다.
3. `issue-to-pr`의 멈춤 조건에 걸리면 그 자리와 사람이 정할 것을 기록한다. 이 이슈에 직접 또는 간접으로 막힌 대기 이슈는 건너뛴다. 나머지는 계속 진행한다.
4. 다음 이슈를 시작하기 전에 `git status --porcelain`이 비어 있지 않으면 실행 전체를 멈춘다. 남은 파일을 되돌리지 않는다.
5. 메인 컨텍스트에는 이슈마다 2·3번의 기록만 남긴다. diff와 로그는 다음 이슈로 가져가지 않는다.

쌓은 브랜치를 rebase하거나 force-push하지 않는다. 앞 PR이 바뀌어 맞춰야 하는 브랜치는 보고에 적는다. 사람이 요청하면 base 브랜치를 merge로 받는다.

## 3. 마무리 보고

한국어로 한 번에:

- 만든 Draft PR 표(이슈 · PR · base · 테스트 결과)
- 쌓은 PR이 있으면 머지 순서(앞 PR → 뒤 PR). 앞 PR이 머지되어 base가 `develop`으로 바뀐 뒤 머지해야 `develop`에 들어간다
- 멈춘 이슈와 멈춘 자리, 사람이 정할 것, 그 때문에 건너뛴 이슈
- 제외한 이슈와 이유. 막는 PR이 머지되거나 열린 뒤 `/spec-to-prs <상위 번호>`를 다시 부르라고 안내한다
- 다음 할 일: PR마다 리뷰, (필요 시) 플레이테스트, 요약 다듬기, 순서대로 머지, 머지한 이슈 닫기(PR 본문의 `Refs`는 이슈를 닫지 않는다)
- 서브에이전트 실행 수, 남긴 judgement call 수

상위 이슈와 하위 이슈를 `Status = Done`으로 옮기거나 닫지 않는다.
