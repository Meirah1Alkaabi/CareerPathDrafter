---
name: vault
description: This vault's write/read verbs. capture: on "save this" — make a knowledge note (title, type learning or reference, created, tags), add it to knowledge/index.md, then stop for review. record: on "record this decision" or "we decided" — create the next numbered ADR in project/adr/ (type adr, status proposed), link it from knowledge/index.md, then stop for review. aim: on "set a goal", "my goal is", or "I'm aiming for" — create a goal note (type goal, status active, target date, success criteria, tags), link it from knowledge/index.md, then stop for review. recall: on "what do I know about" — read knowledge/index.md, follow the links, cite the notes, never write.
---

# Vault skill — CareerPathDrafter

Four verbs against this repo's vault. Every write stops short of `git commit` —
the human reviews the `git diff` and commits (per the project CLAUDE.md).
Never run `git commit` from this skill.

## capture — trigger: "save this"

1. Decide the note type: `learning` (something you learned) or `reference`
   (an external source/fact worth keeping).
2. Copy `templates/learning.md` or `templates/reference.md` to
   `knowledge/<kebab-case-title>.md`.
3. Fill in `title`, `type`, `created` (today, `YYYY-MM-DD`), `tags`, and the
   body. Every note needs at least one `[[link]]` — no orphans.
4. Add a line for the note to `knowledge/index.md` (create it with a
   `# Knowledge index` heading if it doesn't exist yet).
5. Stop. Report the new file path and the index diff. Do not commit.

## record — trigger: "record this decision" or "we decided"

1. List `project/adr/` and find the highest `NNNN-*.md` prefix. The new ADR
   is `NNNN + 1`, zero-padded to 4 digits (first one is `0001`).
2. Copy `templates/adr.md` to `project/adr/NNNN-<kebab-case-slug>.md`.
3. Fill in `title`, `type: adr`, `created`, `tags`, `status: proposed`, and
   the body (Context / Decision / Why / When I'd revisit).
4. Link the new ADR from `knowledge/index.md` under a `## Decisions` section
   (create the section if it's missing).
5. Stop. Report the new file path and the index diff. Do not commit.

## aim — trigger: "set a goal", "my goal is", "I'm aiming for"

1. Copy `templates/goal.md` to `knowledge/<kebab-case-title>.md`.
2. Fill in `title`, `type: goal`, `created`, `tags`, `status: active`,
   `target_date`, and a success-criteria section.
3. Do not add an options-considered section — a goal is a direction you're
   heading, not a choice already made. That distinction is `record`'s job.
4. Link it from `knowledge/index.md` under a `## Goals` section (create the
   section if it's missing).
5. Stop. Report the new file path and the index diff. Do not commit.

## recall — trigger: "what do I know about"

1. Read `knowledge/index.md`.
2. Follow the `[[links]]` to the notes relevant to the question.
3. Answer by citing the specific notes (title + path). Never create or edit
   a file for this verb.
