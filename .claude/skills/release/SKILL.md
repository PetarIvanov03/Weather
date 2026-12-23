---
name: release
description: Pre-release checklist for shipping the weather app to GitHub Pages — review the pending diff, cache-bust ?v=, sync README, smoke test, then propose a commit message and ask. Commits only on the user's explicit OK; never merges into main.
disable-model-invocation: true
argument-hint: [release name / summary]
---

# Release checklist

Ships = the user merges `develop` into `main`; GitHub Pages deploys it. You prepare
and report; the merge is always the user's (CLAUDE.md "Branches").

## 1. What's going out

```sh
git status --short
git fetch
git log --oneline origin/main..HEAD
git diff --stat origin/main...HEAD
```

Summarise the change set in user terms. Flag anything that looks unrelated to
the release (stray files, debug `console.log`, test pages like the old
`test.html`, commented-out code) and ask before including it.

## 2. Cache-bust

```sh
grep -o '\(styles\.css\|app\.js\)?v=[0-9]*' index.html
git show origin/main:index.html | grep -o '\(styles\.css\|app\.js\)?v=[0-9]*'
git diff --name-only origin/main -- app.js styles.css
```

If `app.js` or `styles.css` changed vs `origin/main`, both `?v=` values must equal each other and be higher than the
deployed ones. Fix it if not.

## 3. Review

Run `/code-review` (default level) on the diff against `origin/main`, or review it inline
against CLAUDE.md "Code conventions": `TXT` strings, `escapeHtml` on API
strings, null-safe reads, race guards, reduced-motion, `hover: hover`, 768px breakpoint.
Report findings; fix only with the user's OK.

## 4. Docs

README matches the shipped behaviour: Features, Detail popups, Data sources,
threshold names, Known limitations. Meta/OG text in `index.html` and
`manifest.json` still accurate if the feature set changed.

## 5. Smoke test

Run `/smoke-test` with the release's main feature as the focus area.

## 6. Breaking changes?

Check the diff against CLAUDE.md "Ask first" #3 (saved-location schema, URLs,
manifest, removed/renamed features, units/defaults, new hosts). If any applies,
list it with its migration and get an explicit OK before going on.

## 7. Hand-off

Give the user:
- the pass/fail summary,
- the files to stage, if anything is uncommitted,
- a ready commit message (subject ≤ 60 chars, imperative, body = what & why),

then ask: commit and push? Do it only if their reply says so, on your own branch.
Once everything is in `develop`, the user opens the PR from `develop` into `main` and
merges it; that merge deploys.
After the merge: suggest checking https://ivanovp.site in ~1–2 min with a hard reload.
