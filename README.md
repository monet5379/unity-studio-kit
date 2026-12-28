# unity-studio-kit

Unity 프로젝트를 열 때마다 규칙을 복사하지 않도록, **공통 Cursor 규칙과 가이드를 한곳에 모아 두는 Kit**이다. 작업 중인 게임·패키지 repo와 이 저장소를 워크스페이스에 같이 두면, 에이전트와 본인이 같은 기준을 쓴다.

문서 문체·목차: [`docs/common/WritingGuide.md`](docs/common/WritingGuide.md)

## 이 Kit로 하는 일 / 안 하는 일

| 하는 일 | 안 하는 일 |
|---------|------------|
| AI 규칙(`.cursor`), 공통·프로필 가이드(`docs/`), Cursor skill(`.cursor/skills/`), 새 프로젝트 `AGENTS` 템플릿 | Unity 런타임 코드, UPM 패키지 소스 |
| personal / game 프로필별 **재사용 규약** | 웹 사이트용 글쓰기 규칙 |
| | 타이틀 전용 경로·도메인 규칙 (각 게임 repo에 둠) |
| | 패키지 UI 언어 전환 구현 (에디터·F1·인게임 Prefs·메뉴·문자열). personal [LocaleDocs](docs/personal/LocaleDocs.md)는 README를 한글로만 두는 규칙 |

## 프로필 고르기

규칙은 네 층이다. **common은 항상** 쓰고, personal · game · prototype 중 **하나만** 고른다.

| 층 | 언제 | 문서 무게 |
|----|------|-----------|
| **common** | 모든 작업 | `.meta`, C#, 스코프, 이슈·PR 워크플로우, Shell, 커밋 |
| **personal** | 공개 패키지·실험·데모 | README (계약) + Architecture |
| **game** | 출시·팀 타이틀 | Architecture · Plan · 개발 프로세스 |
| **prototype** | HTML/JS 규칙·밸런스 검증 | 질문·종료 조건 · 헤드리스 검증 · 본편 이관 |

프로젝트 루트 `AGENTS.md`에 적는다.

```text
profile: personal   # or game | prototype
```

자세한 차이: [`docs/personal/Overview.md`](docs/personal/Overview.md) · [`docs/game/Overview.md`](docs/game/Overview.md)

## 시작하기

1. 이 저장소를 clone한다.  
2. [`templates/`](templates/README.md)에서 프로필에 맞는 `AGENTS.*.md`를 프로젝트 루트에 `AGENTS.md`로 복사하고 `<…>`를 채운다.  
3. Cursor에서 **프로젝트 + unity-studio-kit**을 멀티 루트로 연다.

```text
<workspace>/
├── MyUnityProject/
└── unity-studio-kit/
```

- Kit의 `common` + 선택한 프로필 문서를 따른다.  
- 타이틀 전용 규칙은 프로젝트 쪽 `.cursor/rules/<title>/`에만 둔다.  
- 나중에 버전 pin이 필요하면 submodule + junction으로 `common`과 해당 프로필만 붙일 수 있다.

## 한 화면에서 보기

`node scripts/build-viewer.mjs`를 실행하면 문서·규칙·스킬·템플릿을 모은 `kit-viewer.html`이 저장소 루트에 생긴다. 브라우저로 바로 열린다. 저장소에는 올리지 않으니, 문서를 고친 뒤에는 다시 실행한다.

## 구조

```text
unity-studio-kit/
├── docs/common|personal|game|prototype/
├── .cursor/
│   ├── rules/common|personal|game/
│   └── skills/         ← Cursor Agent skill (DOTS·빌드)
├── skills/             ← 공통 스킬 정본 (Matt · Ponytail)
├── scripts/            ← 스킬 정션 연결 · 뷰어 생성
└── templates/          ← AGENTS 복사본
```

`common` 중 스코프·Shell·Unity 기본·Unity CLI(에이전트)는 `alwaysApply`. C#·네이밍·글쓰기는 glob. 커밋 메시지는 커밋할 때 따른다.  
personal / game은 `alwaysApply: false` — `profile:`에 맞는 것만 따른다.

| 문서 | 링크 |
|------|------|
| 글쓰기 | [WritingGuide](docs/common/WritingGuide.md) |
| 공통 | [docs/common](docs/common/README.md) · [규칙 평가 스코어카드](docs/common/RulesEvaluationScorecard.md) |
| personal | [docs/personal](docs/personal/README.md) |
| game | [docs/game](docs/game/README.md) |
| prototype | [docs/prototype](docs/prototype/README.md) |
| 템플릿 | [templates](templates/README.md) |
| 공통 스킬 (Matt · Ponytail) | [`skills/`](skills/README.md) · 정션 연결 [`scripts/link-skills.ps1`](scripts/link-skills.ps1) |
| DOTS skill | [`.cursor/skills/unity-ecs-patterns`](.cursor/skills/unity-ecs-patterns/SKILL.md) |
| 빌드 skill | [`.cursor/skills/unity-build-pipeline`](.cursor/skills/unity-build-pipeline/SKILL.md) |

스킬은 해당 요청·단계에서만 킨다 (규칙 alwaysApply 아님). game Design·Verify static은 [DevelopmentProcess](docs/game/DevelopmentProcess.md).  
DOTS·Entities는 위 DOTS skill을 쓰고, hybrid·system group·Entities pin은 **타이틀** `Architecture_*` / `AGENTS.md`가 이긴다.  
플레이어 빌드·IL2CPP·stripping·CI `-executeMethod`는 빌드 skill을 쓰고, Unity 루트·타깃·Addressables 프로필은 **타이틀**이 이긴다.

## License

[MIT](LICENSE) © 2026 Seunghyeon

제3자 ([`NOTICE`](NOTICE)):
- 포니테일(프로젝트 선택) — [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) (MIT)
- 글쓰기 가이드 — [toss/technical-writing](https://github.com/toss/technical-writing) (CC BY-NC-SA 4.0) · AI 초안 문체 — [epoko77-ai/im-not-ai](https://github.com/epoko77-ai/im-not-ai) (MIT)
- DOTS skill — [wshobson/agents — unity-ecs-patterns](https://github.com/wshobson/agents/tree/main/plugins/game-development/skills/unity-ecs-patterns) (MIT)
- 빌드 skill — [gamedev-skills/awesome-gamedev-agent-skills — unity-build-pipeline](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/main/skills/unity/unity-build-pipeline) (Apache-2.0)
- 리뷰·Design·아키텍처 스킬 — [mattpocock/skills](https://github.com/mattpocock/skills) (MIT)
