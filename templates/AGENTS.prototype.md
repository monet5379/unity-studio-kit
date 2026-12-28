# <PrototypeTitle> — Agent Guide

```text
profile: prototype
kit_local: ../unity-studio-kit
kit_remote: https://github.com/monet5379/unity-studio-kit
```

Unity 본편(`<MainRepo>`)의 게임 규칙·밸런스를 구현 전에 검증하는 HTML/JS 프로토타입이다.
공통 규칙(이슈·PR 워크플로우·커밋·프로토타입 검증 원칙)은 `unity-studio-kit`을 정본으로 따르며, 아래 항목만 이 프로젝트의 고유 설정이다.

| Kit | 경로 |
|-----|------|
| 공통 | `unity-studio-kit/docs/common/` (`AgentWorkflow.md` · `MultiModelWorkflow.md` · `CommitMessages.md`) |
| 프로필 | `unity-studio-kit/docs/prototype/PrototypeProcess.md` |

## 프로젝트 고유 설정

- **GitHub Repo:** `monet5379/<prototype-repo>`
- **결론 이관 대상(본편):** `monet5379/<main-repo>` (결론만 이슈로 전달, 코드 미이관)
- **로컬 서버:** 사용자 `http://localhost:<user-port>/` (`start-server.bat`, 미접촉) · AI 전용 `http://localhost:<ai-port>/` (`start-server-ai.bat`)
- **디버그 훅:** `?debug=1` → `window.__<hook>`

## 레이아웃

| 경로 | 용도 |
|------|------|
| `index.html` · `js/main.js` | 진입점 · 부트 |
| `js/game/` · `js/ui/` | 규칙·전투·데이터 · UI 패널 |
| `json/` | 시트 내보내기 데이터 (읽기 전용) |
| `scripts/` | 시트 변환 · 헤드리스 검증 · 측정 봇 |

## 검증 · 데이터 진입점

- **헤드리스 검증:** `node scripts/check.mjs smoke` / `--eval "..."`
- **밸런스 측정:** `docs/measurement.md` · `scripts/measure-bot.mjs`
- **데이터:** `scripts/sheets2json.bat` · `js/game/data.js`

## 안전 (Kit 규칙을 읽지 못하는 도구도 지킨다)

- 삭제: `cmd` 삭제 명령(`rmdir` · `rd` · `del` · `erase`) 금지. 저장소 루트와 저장소 밖은 지우지 않는다. 디렉터리·재귀 삭제는 경로를 보여 주고 확인을 받은 뒤에만 한다. 절차: `unity-studio-kit/docs/common/ShellSafety.md`
- Git: 요청 없이 force push · hard reset · `git config` 변경 금지.
- 작업 폴더: 로컬 git 워크트리를 만들지 않고 이 폴더 하나에서 작업한다. 분리가 필요하면 클라우드에서 구현한다. 상세: `unity-studio-kit/docs/common/AgentWorkflow.md` §작업 폴더
- Claude Code를 쓰면 `unity-studio-kit/templates/claude/settings.json`을 `.claude/settings.json`에 합쳐 `.meta` 편집과 위험한 삭제를 도구로도 막는다.

## 커밋

- 사용자가 명시적으로 요청할 때만 커밋한다(또는 이슈·PR 워크플로우의 `issue/*` 브랜치 작업 시 Kit `CommitMessages.md` 준수).
