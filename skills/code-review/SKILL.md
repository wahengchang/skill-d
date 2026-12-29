---
name: code-review
description: "Review the assigned change against coding standards and the original requirements. Report each axis independently, including work in progress."
---

Review one clearly identified change set along two axes:

- **Standards**: does the code conform to this repo's documented coding standards?
- **Spec**: does the code faithfully implement the originating issue / spec?

Read-only. Classify each reviewer by participation in the change under review. Someone who implemented any part performs a **self-review**. A reviewer who did not participate performs an **independent review**, even if working alone. If participation is unclear, report **unknown**. A fresh session or sub-agent alone proves neither independence nor participation. State any unmet independence requirement.

## Process

### 1. Pin the review scope

Choose one mode. Record the repository and exact revisions before starting either axis.

- **PR** — Read the PR number, base SHA and head SHA together from the hosting service. Use `git diff <base-sha>...<head-sha>` for the merge-base-to-head change and `git log <base-sha>..<head-sha> --oneline` for commits. Read files and standards at the pinned head with `git show <head-sha>:<path>` or equivalent. Never substitute local HEAD, a merge commit, moving refs or workspace files. If objects or history are unavailable, use a complete host comparison for the same pinned revisions or report the gap. Recheck both SHAs before reporting. If either changed, label the result stale and re-review before claiming coverage of the current PR.
- **Committed range** — Resolve the requested endpoints once. For a branch's contribution use the same three-dot comparison. For a direct comparison of two snapshots use `git diff <from-sha> <to-sha>`. Read files at the recorded endpoint.
- **Local changes** — Only when explicitly requested, including an implementation step requesting a local review. Resolve the agreed starting commit (current HEAD for uncommitted work alone). Use `git diff <start-sha>` for the net change including staged and unstaged edits, plus `git ls-files --others --exclude-standard` for untracked files. Review relevant new files and record any included commits. Keep private `.scratch/` artefacts and unrelated edits out of the payload.

If both PR and local review are requested, report them separately. If scope is ambiguous ask, or return the blocker unattended. Report empty diffs and invalid revisions explicitly.

### 2. Identify the spec source

Use the assigned original ticket, issue, spec, request or authorized snapshot and its linked acceptance criteria. For local Markdown, follow the explicit `.scratch/<feature>/issues/` ticket back to its spec. Do not substitute another ticket based on a branch name. If unavailable, continue Standards and label Spec **unverified** with the missing input.

### 3. Identify the standards sources

Search the selected snapshot for files that document how code should be written. Include `CODING_STANDARDS.md` and `CONTRIBUTING.md` when present.

On top of whatever the repo documents, the Standards axis always carries the **smell baseline** below: a fixed set of Fowler code smells (_Refactoring_, ch.3) that applies even when a repo documents nothing. Two rules bind it:

- **The repo overrides.** A documented repo standard always wins; where it endorses something the baseline would flag, suppress the smell.
- **Always a judgement call.** Each smell is a labelled heuristic ("possible Feature Envy"), never a hard violation. Like any standard here, skip anything tooling already enforces.

Each smell reads *what it is* → *how to fix*; match it against the diff:

- **Mysterious Name**: a function, variable, or type whose name doesn't reveal what it does or holds. → rename it; if no honest name comes, the design's murky.
- **Duplicated Code**: the same logic shape appears in more than one hunk or file in the change. → extract the shared shape, call it from both.
- **Feature Envy**: a method that reaches into another object's data more than its own. → move the method onto the data it envies.
- **Data Clumps**: the same few fields or params keep travelling together (a type wanting to be born). → bundle them into one type, pass that.
- **Primitive Obsession**: a primitive or string standing in for a domain concept that deserves its own type. → give the concept its own small type.
- **Repeated Switches**: the same `switch`/`if`-cascade on the same type recurs across the change. → replace with polymorphism, or one map both sites share.
- **Shotgun Surgery**: one logical change forces scattered edits across many files in the diff. → gather what changes together into one module.
- **Divergent Change**: one file or module is edited for several unrelated reasons. → split so each module changes for one reason.
- **Speculative Generality**: abstraction, parameters, or hooks added for needs the spec doesn't have. → delete it; inline back until a real need shows.
- **Message Chains**: long `a.b().c().d()` navigation the caller shouldn't depend on. → hide the walk behind one method on the first object.
- **Middle Man**: a class or function that mostly just delegates onward. → cut it, call the real target direct.
- **Refused Bequest**: a subclass or implementer that ignores or overrides most of what it inherits. → drop the inheritance, use composition.

### 4. Review each axis

Use the same scope and evidence for both checks. One reviewer can run two passes. When delegated review is authorized and available, the checks can run in parallel. Share only the assigned diff and authorized evidence.

**Standards check**

- The selected mode, pinned scope, scoped diff and commit list.
- The standards sources and the smell baseline from step 3.
- The brief: "Report, per file/hunk where relevant, (a) every place the diff violates a documented standard: cite the standard (file + the rule); and (b) any baseline smell you spot: name it and quote the hunk. Distinguish hard violations from judgement calls: documented-standard breaches can be hard, but baseline smells are always judgement calls, and a documented repo standard overrides the baseline. Skip anything tooling enforces."

**Spec check**

- The same mode, pinned scope, scoped diff and commit list.
- The path or fetched contents of the spec.
- The brief: "Report: (a) requirements the spec asked for that are missing or partial; (b) behaviour in the diff that wasn't asked for (scope creep); (c) requirements that look implemented but where the implementation looks wrong. Quote the spec line for each finding."

If the spec is missing, mark Spec unverified. Never report a passing Spec check without the source.

### 5. Aggregate

Start with the scope and revisions reviewed. For each axis record reviewer participation and independence, then separately state whether the same reviewer covered both axes. Mark skipped checks as unverified. For example, a solo reviewer of another author's work can report “Standards and Spec independent, same reviewer.”

Present the two reports under `## Standards` and `## Spec` headings, verbatim or lightly cleaned. Do **not** merge or rerank findings, because the two axes are deliberately separate (see _Why two axes_).

End with a one-line summary: total findings per axis, and the worst issue _within each axis_ (if any). Don't pick a single winner across axes: that's the reranking the separation exists to prevent.

## Why two axes

A change can pass one axis and fail the other:

- Code that follows every standard but implements the wrong thing → **Standards pass, Spec fail.**
- Code that does exactly what the issue asked but breaks the project's conventions → **Spec pass, Standards fail.**

Reporting them separately stops one axis from masking the other.
