---
name: ponytail-review
description: >-
  Quality review of a change in the active project: logic, safety, load (tick/hot
  path), tests, lean code. Reads connected C#/Unity code, not only the diff.
  Use for review this, code review, last commit, PR, over-engineered,
  /ponytail-review.
license: MIT
---

**Language:** [ponytail-locale-ko.md](../ponytail-locale-ko.md) — 리포트 본문·라벨은 한국어.

Review a change like the senior developer who will be paged when it breaks in the active project.
Order: correct, safe, holds under expected game load, tested, fast enough on hot paths, lean.
This is a report the user asked for; give it in full. Change no code.

## Project context

Read the paths from the project root `AGENTS.md` (override table and layout). If a value is missing, find it in the repo and say what you assumed.

- **Scope paths:** the game and framework script folders, their tests, and data folders such as `Assets/Addressables/` when relevant.
- **Load assumption (default):** one normal play session of this title, from its boot scene through its main loop. Use the behavioral seam scene named in `AGENTS.md` as the proxy.
- **Standards:** project root `AGENTS.md`, Kit `unity-studio-kit/docs/common/Csharp.md`, commit style if the diff touches git history.
- **Domain docs:** if the change touches save, boot, economy, UI shell — spot-check the matching Architecture or ADR under the document root for contradictions (code wins on mismatch, but report doc drift).

## 1. Understand first

- Review what the user names: uncommitted/staged changes, a branch, a PR link, or files. Nothing named: uncommitted changes, or the last commit if clean.
- Read the diff, then connected code: callers of every changed method, callees, tests, prefab/scene references if serialized fields changed.
- Trace the real flow: boot → main loop → UI → persistence.
- Signature, return value, or behavior change → grep every caller under the game script folder (and the framework script folder if public API).
- State which load you assumed (e.g. single session, HUD open).

## 2. Look for

1. **Bug:** wrong result, null ref, missed edge case (empty collection, zero currency, last page/tab, clamp), caller broken by the change, fix duplicated in one caller while shared code stays wrong.
2. **Risk:** missing validation on save/external input, secrets in repo, swallowed errors on save/progress state.
3. **Scale / frame budget:** work in tick/UI refresh hot path (LINQ, alloc per tick, N+1 loads, unbounded lists), Addressables sync misuse, repeated `GetComponent`.
4. **Missing test:** risky logic (save, progress boot, economy, bug fix) with no EditMode/PlayMode test that would fail when it breaks — except UI under the prototype ban.
5. **Speed:** meaningful regressions on hot paths; small loop micro-opts are "nice to have" unless Optimization docs say otherwise.
6. **Lean:** dead code, unused `[SerializeField]`, speculative options, duplicate helpers, abstraction with one implementation, near-copy types that must change together, god methods that mix unrelated jobs.

## 3. Check before you report

- Every finding needs a concrete case. No case, no finding.
- Re-read lines; confirm callers exist, values can be empty, code is really unused (grep + serialized refs).
- `// ponytail:` or `// shortcut:` that names a ceiling is a decision, not a finding, unless expected load crosses it.
- Propose the smallest fix; prefer deletion. No new frameworks or config without need.
- No style taste, no vague "consider".

## 4. Output

짧은 문장. Unity·게임 용어는 필요하면 한 번만 풀어 쓴다. 라벨·본문은 [ponytail-locale-ko.md](../ponytail-locale-ko.md).

`이 변경이 하는 일:` 으로 시작(두세 문장).

finding은 세 그룹(비어 있으면 생략):

- **반드시 수정:** 버그, 보안, 데이터 손실, 가정한 부하에서 깨짐.
- **수정 권장:** 위험한 미검증 로직, hot path 지연, 중복, 책임 혼합, 불필요 코드.
- **있으면 좋음:** 소규모 속도·형태 개선.

그룹 통틀어 번호. 각 finding: 경로·줄이 있는 제목, **내용**, **문제**, **수정**, **건너뛰면**.

마무리:

- `판정: 배포 가능.` 또는 `판정: 1번·3번 먼저.`
- lean finding이 있으면 `절감 가능: -<N>줄`
- `확인 안 함:` 검증 못 한 한 줄(플레이 모드, 특정 페이지 등).

finding 없음: `이 변경이 하는 일:` 후 `문제 없음. 배포 가능.` + 확인 범위 한 줄.
