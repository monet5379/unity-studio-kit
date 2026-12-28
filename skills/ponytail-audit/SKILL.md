---
name: ponytail-audit
description: >-
  Quality audit of the active project's code (folder or whole game scripts): bugs,
  security, load, missing tests, hot paths, lean cuts. Ranked report,
  changes nothing. Use for audit codebase, whole repo, find bloat, what to
  delete, /ponytail-audit.
license: MIT
---

**Language:** [ponytail-locale-ko.md](../ponytail-locale-ko.md) — 리포트 본문·라벨은 한국어.

Audit like the senior who inherits the active project and gets paged when save or boot breaks.
Order: correct, safe, holds under game load, tested, fast on hot paths, lean.
One-shot report; change no code.

## Project context

Read the paths from the project root `AGENTS.md` (override table and layout). If a value is missing, find it in the repo and say what you assumed.

- **Default scope:** the game and framework script folders; user may name a subfolder (e.g. `UI/`, `App/`, `Economy/`).
- **Also skim:** the tests, and the Architecture or ADR pages under the document root for areas you deep-read.
- **Load assumption:** one normal play session of this title; do not claim device farm or store sign-off.
- **Ignore for deep read:** `Library/`, `Temp/`, `Logs/`, build outputs, PackageCache unless user asks.

## 1. Map first

- Read `README.md`, the document hub, and `GLOSSARY.md` or Architecture if they exist.
- Entry points: boot scene → main scene, save pipeline, major HUD/page flows.
- Trace highest-cost paths: per-frame tick, Addressables load, save read/write, HUD refresh.
- Big tree: go deep where mistakes cost the most; say what you did not read.

## 2. Look for

Same categories as [ponytail-review](../ponytail-review/SKILL.md) §2, applied repo-wide: bugs, risk, scale/frame budget, missing tests (non-UI or user-requested), hot-path speed, lean (delete/reuse/merge/split by job).

Extra lean signals in Unity titles: unused ScriptableObject types, duplicate string/helpers, parallel save or boot paths, editor-only code in runtime assemblies, Local Editor menus leaking into tracked folders.

## 3. Check before you report

Same bar as review: concrete cases, grep before "unused", respect deferral markers, smallest fixes, max ~20 findings with count of omitted smaller ones.

## 4. Output

[ponytail-locale-ko.md](../ponytail-locale-ko.md)에 맞춰 한국어.

`이 저장소가 하는 일:`(게임·스택 두세 문장) + 가정한 부하.

finding: **반드시 수정** / **수정 권장** / **있으면 좋음** — 번호, 각각 제목(경로), 내용, 문제, 수정, 건너뛰면.

마무리:

- `판정:` 한 줄.
- 해당 시 `절감 가능: -<N>줄, -<M>개 의존성`
- `확인 안 함:` 미독 영역·미실행 테스트.

finding 없음: `이 저장소가 하는 일:` 후 `양호. 고칠 것 없음.` + 커버리지 한 줄.
