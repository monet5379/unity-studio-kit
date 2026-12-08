# Triage 라벨과 Status 전환

이슈의 진행 단계는 GitHub Project `Status`, 성격은 Issue `Type`(`Bug`·`Feature`·`Task`)에만 둔다. 이 문서는 `Status`와 겹치지 않는 **triage 판단 라벨 5종**과 `Status` 전환 시 라벨 갱신 규칙을 정한다.

## Triage

스킬은 다섯 가지 triage 역할로 말한다. GitHub 이슈에는 이 표의 오른쪽 열을 라벨 이름으로 붙인다.

| 스킬 역할 | 라벨 | 의미 |
|-----------|------|------|
| `needs-triage` | `needs-triage` | 담당자가 이슈를 평가해야 함 |
| `needs-info` | `needs-info` | 제보자에게 추가 정보 대기 |
| `ready-for-agent` | `ready-for-agent` | 스펙이 충분해 에이전트가 진행 가능 |
| `ready-for-human` | `ready-for-human` | 사람이 구현해야 함 |
| `wontfix` | `wontfix` | 처리하지 않음 |

트래커 어휘가 다르면 **이 표의 오른쪽 열만** 고친다. `ready-for-human`은 사람 선행만이다. 뒤 티켓의 `Blocked by`에 넣지 않는다.

## Status 기준 라벨 전환

triage 라벨은 이슈당 최대 하나이다. Project `Status`가 바뀌면 이전 triage 라벨을 반드시 떼고 아래 표에 맞춘다.

| Project `Status` | 허용 triage 라벨 (최대 1개) | 떼야 할 라벨 | 조건 |
|------------------|-----------------------------|--------------|------|
| `Backlog` | `needs-triage` · `needs-info` | `ready-*`, `wontfix` | 생성 직후·미검토·정보 대기 |
| `Ready` | `ready-for-agent` · `ready-for-human` | `needs-*`, `wontfix` | **Type 필수**, 수용 기준 확정 |
| `In progress` | 없음 | 모든 triage 라벨 | 구현 착수 |
| `In review` | 없음 | 모든 triage 라벨 | PR 오픈·리뷰·플레이테스트 대기 |
| `Done` | 정상 완료: 없음 / 미처리 종료: `wontfix` | 그 외 모든 triage 라벨 | 이슈 닫기 (`completed` / `not_planned`) |

- 다시 열기(`reopened`)는 `Backlog`(`needs-triage`) 또는 `Ready`(`ready-for-agent`·`ready-for-human`)로 되돌리고 `wontfix`를 뗀다.
- `Status`·`Type`과 겹치는 라벨(`in-progress`, `done`, `bug`, `enhancement`, `documentation`, `question`)은 쓰지 않는다.
- `resolved`, `Completed`, `superseded`는 쓰지 않는다. 기능 archive는 라벨이 아니라 스펙 이슈를 닫는 동작이다.
