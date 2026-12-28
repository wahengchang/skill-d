---
name: to-tickets
description: "Split a spec, plan or discussion into local, independently verifiable tickets in .scratch/<feature>/issues/ with explicit dependencies."
disable-model-invocation: true
---

# To Tickets

Break a plan, spec, or conversation into a set of **tickets**: tracer-bullet vertical slices, each declaring the tickets that **block** it.

Resolve paths from the assigned project root in the current worktree (normally `git rev-parse --show-toplevel`), never from the installed skill. Verify the project before writing. If ambiguous, ask or return the missing target unattended. Create scratch directories only as needed. Keep scratch files untracked and redact sensitive data. Reject path traversal, escaping symlinks and tracked scratch destinations.

Use a stable kebab-case feature slug, reserving `reports` and `handoffs` for shared output. Reuse the supplied feature directory or an unambiguous existing match. Keep unrelated features separate.
Use local Markdown directly. No setup is needed. A supplied external issue is input only. Do not publish, assign, enqueue, implement, or change a tracker.

## Process

### 1. Gather context

Prefer the supplied original and its acceptance criteria. Read the matching `.scratch/<feature>/spec.md` if present and existing tickets before editing. If an explicit source is unreadable, request its contents or an authorized snapshot. Never guess from a similarly named directory. For discussion-only work include enough original scope and checks to stand alone.

### 2. Explore the codebase (optional)

If you have not already explored the codebase, do so to understand the current state of the code. Ticket titles and descriptions should use the project's domain glossary vocabulary, and respect ADRs in the area you're touching.

Look for opportunities to prefactor the code to make the implementation easier. "Make the change easy, then make the easy change."

### 3. Draft vertical slices

Break the work into **tracer bullet** tickets.

<vertical-slice-rules>

- Each slice cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests): vertical, NOT a horizontal slice of one layer
- A completed slice is demoable or verifiable on its own
- Each slice is sized to fit in a single fresh context window
- Any prefactoring should be done first

</vertical-slice-rules>

Give each ticket its **blocking edges**: the other tickets that must complete before it can start. A ticket with no blockers is dependency-free. Execution still needs a separate assignment.

**Wide refactors are the exception to vertical slicing.** A **wide refactor** is one mechanical change (rename a column, retype a shared symbol) whose **blast radius** fans across the whole codebase, so a single edit breaks thousands of call sites at once and no vertical slice can land green. Don't force it into a tracer bullet; sequence it as **expand–contract**. First expand: add the new form beside the old so nothing breaks. Then migrate the call sites over in batches sized by blast radius (per package, per directory), each batch its own ticket blocked by the expand, keeping CI green batch to batch because the old form still exists. Finally contract: delete the old form once no caller remains, in a ticket blocked by every migrate batch. When even the batches can't stay green alone, keep the sequence but let them share an integration branch that all block a final integrate-and-verify ticket; green is promised only there.

### 4. Check the breakdown

Show the title, delivered behaviour and blockers per ticket. Verify every acceptance criterion is covered, all local blocker IDs exist, and the graph has no cycles or self-dependencies. Split oversized slices. Report external prerequisites separately. Reuse prior decisions. Ask only about material ambiguities. Unattended, save independent work and report the pending questions without waiting.

### 5. Save locally and stop

Write one file per slice at `.scratch/<feature>/issues/<NN>-<slug>.md`. Start at 01 in dependency order on the first run. On subsequent runs match by stable ID and outcome, retain filenames, append new IDs above the existing maximum and preserve human notes, completed checks, status and evidence. Never renumber or delete tickets to reflect a changed order. Flag conflicting edits or ambiguous matches before changing those files.

Use the following fields for each ticket. The local status is a planning note. It grants no execution rights.

```markdown
# 01 — <deliverable>

Source: <relative link to original spec or supplied source>
Status: draft
Blocked by: <ticket IDs or none>
External prerequisites: <required result or none>

## Behaviour
<scope, exclusions and relevant constraints>

## Acceptance
- [ ] <criterion ID, observable result and verification>

## Evidence and notes
```

Return the project-relative paths, dependency order, uncovered criteria and pending decisions. Preserve a supplied parent issue unchanged.
