---
name: ponytail-debt
description: >-
  Ledger of deliberate deferrals in the active project: // ponytail: and //
  shortcut: markers (and user-named markers). One-shot report, changes nothing.
  Use for ponytail debt, list shortcuts, /ponytail-debt.
license: MIT
---

**Language:** [ponytail-locale-ko.md](../ponytail-locale-ko.md) — 원장·요약은 한국어.

Collect every deliberate deferral marker so shortcuts do not become permanent.
Markers follow the upstream `shortcut:` / `ponytail:` convention; prefer a small test or assert over new markers when a test is practical.

## Scan

From repo root, search tracked sources (respect `.gitignore`):

```powershell
git grep -nE '(//|/\*) ?(shortcut|ponytail):' -- '*.cs' '*.js' '*.mjs' '*.ts' '*.html'
```

Add `'*.md'` if the user wants doc markers. If the user names a custom marker (`/ponytail-debt TODO`), grep that word instead.

Skip hits that are not deferrals (e.g. prose about keyboard shortcuts). Each real hit is one ledger row.

## Output

파일별 그룹, 마커당 한 행(설명은 한국어):

`<file>:<line>, <무엇을 단순화했는지>. 상한: <limit>. 재검토: <trigger>.`

주석에 있으면 상한·재검토는 그대로 인용. 선택: `git blame -L<line>,<line> <file>` 로 작성자.

재검토 조건 없으면 `재검토 없음` 표기.

마무리 `<N>개 마커, 재검토 없음 <M>개.` 없으면 `단축 부채 없음. 원장 깨끗함.`

## Boundaries

Read-only unless the user asks to write a file (e.g. `PONYTAIL-DEBT.md` under the document root). One-shot.
