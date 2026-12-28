# Unity CLI · 에이전트

personal · game 공통으로, 에이전트가 Shell에서 Unity **headless CLI**(`-batchmode`, `unity test`, `-executeMethod` 등)를 어디까지 실행할지 정한다. 에이전트는 저장소에 문서화된 **테스트 래퍼**만, **에디터가 닫혀 있을 때** 실행한다. 빌드·스모크는 사용자가 실행하고, 에이전트는 **명령 안내**와 **결과 로그 해석**을 맡는다.

에이전트 요약: [`.cursor/rules/common/unity-cli-agent.mdc`](../../.cursor/rules/common/unity-cli-agent.mdc)

## 한 줄

에디터가 닫혀 있으면 `AGENTS.md`에 적힌 테스트 래퍼로 직접 확인한다. 그 밖의 Unity 실행은 명령만 안내하고 사용자가 로컬에서 실행한다.

## 실행해도 되는 것 (에이전트 Shell)

아래를 모두 만족할 때만 실행한다. 만족하면 따로 묻지 않는다.

1. `AGENTS.md` override의 `Unity CLI 진입점`에 적힌 **테스트용** 래퍼이다. 플레이어 빌드나 배포를 겸하는 래퍼는 해당하지 않는다.
2. 그 프로젝트를 연 Unity 에디터가 없다. 래퍼나 프로젝트 스크립트가 확인해 주면 그 결과를 쓰고, 없으면 실행 중인 Unity 프로세스를 본다. 확인되지 않으면 열려 있다고 본다.

실행할 때는 다음을 지킨다.

- 작업과 관련된 테스트를 필터로 먼저 돌린다. 전체 실행은 티켓의 검증 명령이나 PR 직전에 한다.
- 실행한 명령, 통과·실패 수, 실패한 테스트 이름을 보고한다.
- 실행 뒤 `git status`로 재임포트가 바꾼 파일을 확인하고, 작업과 무관한 변경은 커밋하지 않는다.

## Must not (에이전트 Shell)

- 래퍼를 거치지 않고 `Unity.exe` · Hub Editor를 **`-batchmode`**, **`-nographics`**, **`-quit`**, **`-executeMethod`**, **`unity test`** 등으로 호출
- 테스트가 아닌 Unity 래퍼(플레이어 빌드·스모크·에셋 생성) 실행
- 에디터가 열려 있을 때 테스트 래퍼 실행. 에디터를 대신 종료하는 것도 하지 않는다. 저장하지 않은 작업이 사라질 수 있다
- 원인을 고치지 않고 같은 실패를 다시 돌려 통과시키려는 시도
- 래퍼가 없을 때 임의 `Unity.exe` 경로·인자를 **만들어** Shell 실행

## Must

- 에디터가 열려 있어 테스트를 돌릴 수 없거나 플레이어 빌드·스모크가 필요하면 **실행하지 않고**, 프로젝트 `AGENTS.md` override · README · `scripts/README` · `Architecture_*`에 적힌 **진입점 한 줄**을 채팅에 제시한다.
- Windows에서 `.bat`와 `.ps1`을 둘 다 제공하면 안내는 **`.bat`를 우선**한다.
- 래퍼가 **없으면**(`AGENTS` override `—`) Unity **에디터**(Test Runner·문서화된 메뉴) 절차를 안내한다.
- 사용자가 exit code · `Logs/` · `logs/verify/` 등 **산출물**을 주면 그걸로 디버깅·문서 write-back한다.
- C# 변경 후 “확인”은 [AgentWorkflow.md](AgentWorkflow.md) §검증(코드·asmdef·인라인 assert)을 따른다. 코드를 읽어 참조를 확인한 것과 실제로 컴파일한 것을 구분해 보고한다.
- `/tdd`·seam 테스트의 red/green은 테스트 래퍼로 직접 확인한다. 실행할 수 없으면 명령을 안내하고 **미실행**으로 적는다. 사용자가 결과를 넘기기 전에는 통과로 쓰지 않는다.

## 예외

- 위에서 허용하지 않은 실행은 사용자가 채팅에서 **명시 요청**한 경우에만 한다. 에디터가 열려 있으면 요청이 있어도 먼저 닫아 달라고 한다.

## 프로젝트 override (`AGENTS.md`)

| 항목 | 설명 |
|------|------|
| Unity CLI 진입점 | 에이전트가 실행해도 되는 테스트 래퍼. 예: `scripts/unity-test.bat`, `—`(에디터만). 빌드 래퍼를 함께 적으면 `(빌드 · 사용자 실행)`이라고 표시한다 |
| Unity CLI 정본 문서 | 예: `scripts/README.md`, `docs/.../Architecture_Testing.md` |

경로·레인·카테고리는 타이틀·패키지마다 다르다. Kit common은 **실행 허용 범위와 안내 방식**만 고정한다.

## 관련

- Shell 삭제: [ShellSafety.md](ShellSafety.md) (별개)
- 스코프·검증: [AgentWorkflow.md](AgentWorkflow.md)
- game Verify·QA 제안: [DevelopmentProcess.md](../game/DevelopmentProcess.md) §Verify · [verification-qa-defaults.mdc](../../.cursor/rules/game/verification-qa-defaults.mdc)
- CI headless **패턴**(스크립트 작성): [unity-build-pipeline](../../.cursor/skills/unity-build-pipeline/SKILL.md) — 에이전트 Shell 실행 범위는 이 페이지가 이김
