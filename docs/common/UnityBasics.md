# Unity 기본

personal · game 공통으로, 에셋·워크스페이스·커밋에서 **항상 지키는 최소 규칙**이다. 

세부 C#은 [Csharp.md](Csharp.md), 삭제는 [ShellSafety.md](ShellSafety.md)를 본다.

## 에셋

- `.meta` 내용을 손으로 만들거나 고치지 않는다. Unity 에디터가 관리한다.
- 에셋을 옮기거나 지울 때는 `.meta`도 **함께** 옮기고 지운다(에디터 또는 `git mv` · `git rm`). 에셋만 옮기면 Unity가 새 `.meta`를 만들어 그 에셋을 가리키던 참조가 끊긴다 ([Unity Asset Metadata](https://docs.unity3d.com/6000.3/Documentation/Manual/AssetMetadata.html)).
- 새 에셋을 커밋할 때는 Unity가 만든 `.meta`를 같은 커밋에 넣는다. 아직 없으면 에디터나 테스트 래퍼가 만들 때까지 기다린다.
- 씬·프리팹·ScriptableObject GUID를 임의로 바꾸지 않는다.
- 설계·프로세스 `.md`는 `Assets/` 밖(`docs/` 등)에 둔다. Assets 안 README는 짧은 안내만.

## 씬·프리팹 정본

씬·프리팹·UI Canvas·Inspector `[SerializeField]` 배선의 정본은 Unity 에디터가 저장한 YAML이다. 그 배선을 에디터 스크립트로 대신 만들지 않는다.

`Assets/**/Editor/`는 **검증·빌드 설정·에셋 임포트**만 담당한다. 씬·프리팹·GameObject를 생성·수정·배선하는 Setup 스크립트는 두지 않는다.

- 금지: `new GameObject` · `AddComponent`로 콘텐츠를 만듦, `SerializedObject`로 Inspector 참조 주입, `[InitializeOnLoad]` 자동 배선, Setup 메뉴로 씬·프리팹 bootstrap
- 누락은 **런타임 스크립트 + 수동 씬 배치**로 채운다. Validator가 있으면 **읽기만** 하고, 실패 메시지로 빠진 배선을 알린다.
- 허용: `AssetPostprocessor` 등 임포트, Build Settings 등록(씬 내용은 바꾸지 않음), 읽기 전용 검증, Plan·ADR에 **1회**라고 적은 마이그레이션

## 워크스페이스

- Git 저장소 **루트**를 Cursor 워크스페이스로 연다. Unity 하위 폴더만 열지 않는다.
- 이 Kit를 쓸 때는 프로젝트 repo와 `unity-studio-kit`을 멀티 루트로 연다. ([README](../../README.md))

## Git / 커밋

- 커밋은 사용자가 **명시적으로 요청할 때만** 한다.
- 형식·type·본문: [CommitMessages.md](CommitMessages.md). scope·언어·패치노트·제목 이슈 번호는 프로젝트 `AGENTS.md`.
- 요청 없이 `git config` 변경·force push·hard reset 등 파괴적 git 명령을 쓰지 않는다.

## 관련 규칙

- [`.cursor/rules/common/unity-basics.mdc`](../../.cursor/rules/common/unity-basics.mdc)
- 커밋 메시지: [CommitMessages.md](CommitMessages.md) · [`.cursor/rules/common/commit-messages.mdc`](../../.cursor/rules/common/commit-messages.mdc)
- Shell 삭제: [ShellSafety.md](ShellSafety.md)
- Unity headless (에이전트): [UnityCliAgent.md](UnityCliAgent.md) · [`.cursor/rules/common/unity-cli-agent.mdc`](../../.cursor/rules/common/unity-cli-agent.mdc)

