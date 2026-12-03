# Paradaya PM Academy

A learning app with no build step:
- `index.html` holds the design and app code (modules, Decision Room, Claude chat panel)
- `modules.js` holds the module content (steps, quizzes)
- `prompts.js` holds the Claude challenger prompts: base role, product context, challenge modes, personas. The user studies AI by editing these, so keep them readable and commented.

## Where it lives

- **This repo is the source of truth.** The claude.ai artifact is where it's published.
- Artifact: https://claude.ai/artifact/BNWLsmZSs99pEYjbKWaLxu (slug `53fc16be-0fd1-4ed1-ba9f-c86d33cbc00e`)
- Publish with `publish_files` to that slug, sending `index.html`, `modules.js` and `prompts.js`. Get the live `base_version` first with `get_artifact`.
- Declared capabilities: `db` (rules: read/write `admin`, so only the owner and editors), `user`, `sample`. Republishing keeps them. Re-declare only when the page starts or stops using a capability.

## Workflow

1. Edit locally, then open `index.html` in a browser to check. Locally it saves to localStorage, and the feedback buttons are turned off.
2. Commit.
3. Republish to the same slug. The URL and the saved data stay the same.

## Do not break saved data

User data is stored in the artifact's database, separate from the code. It's keyed by these IDs:
- `answers/<moduleId>_s<stepNumber>` (for example `m01_s3`) holds `{text, done, fb, at}`
- `quiz/<moduleId>` holds `{best, last, completed, at}`
- `achievements/a<timestamp>` holds `{date, what, skill, proof, at, source}`
- `decisions/d<timestamp>` holds `{title, why, options:[{name,pros,cons}], assumptions:[{text,conf,test,status}], evidence, chosen, reasoning, changeMind, revisit, status, created, at}`; status is open | testing | decided | revisited
- `chats/c<timestamp>` holds `{title, mode, persona, decisionId, module, messages:[{role,content}], created, at}`

Rules:
- Never rename a module `id` or a collection name.
- Never insert or reorder steps in a module that has saved work. Add new steps at the end.
- New modules and new fields are safe.
- If a structural change is needed, migrate the data with `db_list` / `db_write` in the same change.

## Unlocking a module

In `modules.js`, remove `locked:true` and add `why`, `terms`, `steps`, `done` and `quiz` (5 questions, answer index `a`), following `m01`.

## Decision Room

The user wants product decisions challenged properly, not simplified. The challenger is tough but fair (see `prompts.js`). Build plan, agreed 2026-12-03:
1. Phase 1 (done): decision log, 6 challenge modes, Claude chat panel
2. Phase 2: question bank, prompt lab (edit prompts in the app), rate answers as useful or not, which becomes the eval set for Modules 10–11
3. Phase 3: every module ends by logging or updating decisions

Here in Claude Code, read decisions with `db_list` / `db_get` on the artifact and challenge them with real research.
