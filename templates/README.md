# templates

새 프로젝트(Unity 게임·패키지·HTML/JS 프로토타입)를 시작할 때, 루트 `AGENTS.md`를 처음부터 쓰지 않도록 **복사해 채우는 뼈대**이다.

| 파일 | 프로필 |
|------|--------|
| [AGENTS.personal.md](AGENTS.personal.md) | 공개 패키지·실험 |
| [AGENTS.game.md](AGENTS.game.md) | 출시·팀 타이틀 |
| [AGENTS.prototype.md](AGENTS.prototype.md) | HTML/JS 규칙·밸런스 프로토타입 |
| [docs/agents/issue-tracker.md](docs/agents/issue-tracker.md) | game · GitHub 스펙·티켓 발행 |
| [docs/agents/triage-labels.md](docs/agents/triage-labels.md) | game · 이슈 라벨 |
| [claude/settings.json](claude/settings.json) | 공통 · Claude Code에서 `.meta` 편집과 위험한 삭제를 막는 권한 설정 |
| [docs/plan/tickets/README.md](docs/plan/tickets/README.md) | game · 티켓에 더하는 타이틀 제약 |

## 쓰는 순서

1. 프로필을 고른다 ([personal](../docs/personal/Overview.md) / [game](../docs/game/Overview.md) / [prototype](../docs/prototype/README.md)).  
2. 맞는 파일을 프로젝트 루트에 `AGENTS.md`로 복사한다.  
3. `<…>` 플레이스홀더를 채운다.  
4. Claude Code를 쓰면 `claude/settings.json`을 프로젝트의 `.claude/settings.json`에 복사하거나 합친다.  
5. Cursor에서 **이 프로젝트 + unity-studio-kit**을 멀티 루트로 연다.

에이전트는 Kit의 `docs/<profile>/` · `.cursor/rules/<profile>/`와 이 `AGENTS.md`의 override를 함께 본다. common은 항상 적용된다.
