# docs/common

**모든 프로필**(personal · game · prototype)에 쓰는 정본이다. Unity·C# 문서는 Unity를 쓰지 않는 prototype에는 해당하지 않는다. 프로필 차이는 `docs/personal/` · `docs/game/` · `docs/prototype/`을 본다.  
문서를 추가·수정할 때는 [WritingGuide.md](WritingGuide.md)를 따른다.

| 문서 | 유형 | 적용 | 내용 |
|------|------|------|------|
| [WritingGuide.md](WritingGuide.md) | 프로세스 | docs·AGENTS 작성 시 | 유형·lead·한다체 · AI 초안 문체 · 타이틀 적용·톤 예외 |
| [UnityBasics.md](UnityBasics.md) | 참조 | 항상 | `.meta`, 씬 YAML 정본, 워크스페이스, 커밋 |
| [CommitMessages.md](CommitMessages.md) | 참조 | 커밋 시 | Conventional Commits·한글·본문(why) 필수·프로젝트 override |
| [Csharp.md](Csharp.md) | 참조 | C# 작성·수정 시 | 네이밍·프로퍼티·partial·hot path |
| [ShellSafety.md](ShellSafety.md) | 참조 | 항상 | Shell 삭제 안전 |
| [UnityCliAgent.md](UnityCliAgent.md) | 참조 | 항상 | Unity headless — 에디터가 닫혔을 때 테스트 래퍼만 실행, 나머지는 안내 |
| [AgentWorkflow.md](AgentWorkflow.md) | 프로세스 | 항상 | 스코프·포니테일·검증 · 스킬은 요청·단계 시에만 |
| [MultiModelWorkflow.md](MultiModelWorkflow.md) | 프로세스 | 이슈·PR로 진행할 때 | 설계→구현→리뷰→머지 단계·이슈 축 분리·Kit 접근성 |
| [RulesEvaluationScorecard.md](RulesEvaluationScorecard.md) | 프로세스 | Kit·규칙 점검 시 | 블록별 등급·메모·횡단 패스 |
| [DevImgui.md](DevImgui.md) | 참조 | **선택** · IMGUI 작업 시 | 개발용 Title/Content/Button |

`적용: 선택` 문서는 출시·패키지 계약보다 우선순위가 낮다. 해당 주제를 만질 때만 본다.

Cursor 규칙: [`.cursor/rules/common/`](../../.cursor/rules/common/) · 스킬: [`.cursor/skills/`](../../.cursor/skills/)
